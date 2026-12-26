"""Kiểm tra in ngoại tuyến với WebKitGTK 4.1 và máy in PDF của GTK."""
import json, os
from pathlib import Path
import sys
import gi

gi.require_version("WebKit2", "4.1")
from gi.repository import WebKit2 as WebKit, Gtk, GLib

view=WebKit.WebView()
view.get_settings().set_allow_file_access_from_file_urls(True)
view.get_settings().set_enable_write_console_messages_to_stdout(True)
window=Gtk.Window()
window.add(view)
window.set_default_size(1100,950)
window.show_all()
jobs=iter((theme,i) for theme in ['light','dark'] for i in map(int,os.getenv("PRINT_GROUPS","0,1,2,3,4,5,6,7,8,9").split(",")))
prefix=Path(sys.argv[1]).resolve()
code=Path('tests/sheets.js').read_text()
def print_batch(filename):
    global op
    op=WebKit.PrintOperation.new(view)
    settings=Gtk.PrintSettings()
    settings.set_printer('Print to File')
    settings.set('output-uri',filename.as_uri())
    settings.set('output-file-format','pdf')
    op.set_print_settings(settings)
    setup=Gtk.PageSetup()
    setup.set_paper_size(Gtk.PaperSize.new('iso_a4'))
    for side in ['top','bottom','left','right']:
        getattr(setup,'set_'+side+'_margin')(12,Gtk.Unit.MM)
    op.set_page_setup(setup)
    op.connect('failed',lambda op,e: print('Lỗi in',e))
    op.connect('finished',lambda op: advance())
    op.print_()
    return False
def advance():
    job=next(jobs,None)
    if not job:
        Gtk.main_quit()
        return
    theme,i=job
    name=prefix/f'webkit-{theme}-{i}.pdf'
    def ready(v,result):
        val=v.call_async_javascript_function_finish(result)
        print(name.name,val.to_string(),flush=True)
        GLib.timeout_add(120,print_batch,name)
    view.call_async_javascript_function(code+f'\nreturn (await sheets({i},"{theme}")).join(",");',-1,None,None,None,None,ready)
def loaded(v,e):
    if e==WebKit.LoadEvent.FINISHED: advance()
view.connect('load-changed',loaded)
view.load_uri(Path('index.html').resolve().as_uri())
Gtk.main()

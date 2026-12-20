(function () {
  var scene = document.querySelector('.d1-lab');
  if (!scene || !('IntersectionObserver' in window)) return;
  var observer = new IntersectionObserver(function (entries) {
    if (entries.some(function (entry) { return entry.intersectionRatio >= .5; })) {
      scene.classList.add('d1-play');
      observer.disconnect();
    }
  }, { threshold: .5 });
  observer.observe(scene);
}());

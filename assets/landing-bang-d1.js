(function () {
  var scene = document.querySelector('.d1-lab');
  if (!scene || !('IntersectionObserver' in window)) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      scene.classList.toggle('d1-play', entry.isIntersecting && entry.intersectionRatio >= .5);
    });
  }, { threshold: .5 });
  observer.observe(scene);
}());

function scrollToId(id) {
    var element = document.getElementById(id);
    element.scrollIntoView({behavior: "smooth"})
    window.history.pushState({}, "", './index.html#' + id);
}

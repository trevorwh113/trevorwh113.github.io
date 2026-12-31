function scrollToId(id) {
    var element = document.getElementById(id);
    element.scrollIntoView({behavior: "smooth"})
    window.history.pushState({}, "", './index.html#' + id);
}

class NavBarHome extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header>
            <nav>
                <button class="home-button" onclick="window.location.href='./index.html'">
                    <h1>Trevor White</h1>
                </button>
                <button class="nav-button" onclick="scrollToId('about')">
                    <h1>About</h1>
                </button>
                <button class="nav-button" onclick="scrollToId('games')">
                    <h1>Games</h1>
                </button>
                <button class="nav-button" onclick="scrollToId('projects')">
                    <h1>Projects</h1>
                </button>
            </nav>
            </header>
        `;
    }
}

class NavBar extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header>
            <nav>
                <button class="home-button" onclick="window.location.href='./index.html'">
                    <h1>Trevor White</h1>
                </button>
                <button class="nav-button" onclick="window.location.href='./index.html#about'">
                    <h1>About</h1>
                </button>
                <button class="nav-button" onclick="window.location.href='./index.html#games'">
                    <h1>Games</h1>
                </button>
                <button class="nav-button" onclick="window.location.href='./index.html#projects'">
                    <h1>Projects</h1>
                </button>
            </nav>
            </header>
        `;
    }
}

customElements.define("nav-bar-home", NavBarHome);
customElements.define("nav-bar", NavBar);
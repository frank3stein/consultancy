<script>
  let open = false;

  function close() {
    open = false;
  }
</script>

<a class="skip" href="#main">Skip to content</a>
<header class="site-header" class:open>
  <div class="wrap nav">
    <a class="brand" href="#top" on:click={close}>
      <span class="mark">EVM</span>
      <span>
        <span class="brand-name">Consultancy</span>
        <span class="brand-kicker">Frontend and cloud teaching</span>
      </span>
    </a>
    <button
      class="menu-btn"
      type="button"
      aria-expanded={open}
      aria-controls="site-nav"
      on:click={() => (open = !open)}
    >
      {open ? "Close" : "Menu"}
    </button>
    <ul id="site-nav" class="nav-links">
      <li><a href="#tracks" on:click={close}>Tracks</a></li>
      <li><a href="#workshops" on:click={close}>Workshops</a></li>
      <li><a href="#work" on:click={close}>Work</a></li>
      <li><a href="#about" on:click={close}>About</a></li>
      <li><a href="#contact" on:click={close}>Contact</a></li>
    </ul>
  </div>
</header>

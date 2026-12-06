<script>
  import "./global.css";
  import Nav from "./components/site/Nav.svelte";
  import Contact from "./components/site/Contact.svelte";
  import { profile, tracks, workshops, projects, steps } from "./content.js";

  let projectFilter = "All";

  $: visibleProjects =
    projectFilter === "All"
      ? projects
      : projects.filter((project) => project.track === projectFilter);
</script>

<Nav />
<main id="main">
  <section class="hero" id="top">
    <div class="wrap">
      <div class="hero-grid">
        <div>
          <p class="eyebrow">IT teaching practice</p>
          <h1>Frontend and cloud, taught from the work.</h1>
          <p class="lede">
            {profile.name} teaches the skills behind a modern interface and the
            cloud that runs it. Sessions stay on JavaScript, React, AWS, and
            the delivery work that gets a project into production.
          </p>
          <div class="actions">
            <a class="button primary" href="#workshops">See the workshops</a>
            <a class="button ghost" href="#contact">Ask about training</a>
          </div>
        </div>
        <aside class="syllabus" aria-label="Syllabus">
          <h2>Two tracks. One practice.</h2>
          <div class="syllabus-cols">
            <div>
              <h3>Frontend</h3>
              <ul>
                <li>HTML, CSS, accessibility</li>
                <li>JavaScript</li>
                <li>React and testing</li>
                <li>Next.js and TypeScript</li>
              </ul>
            </div>
            <div>
              <h3>Cloud</h3>
              <ul>
                <li>AWS Lambda and data</li>
                <li>CI/CD and CloudFormation</li>
                <li>Docker and Kubernetes</li>
                <li>Azure with Bicep</li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
      <div class="stats">
        <div class="stat">
          <strong>Since 2018</strong>
          <span>Mentor for Udacity JavaScript, React, and AWS Cloud &amp; DevOps.</span>
        </div>
        <div class="stat">
          <strong>98/100</strong>
          <span>Project feedback score in 2020, across reviews of student work.</span>
        </div>
        <div class="stat">
          <strong>Under an hour</strong>
          <span>Typical project-review turnaround, against an eight-hour window.</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="tracks">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">Tracks</p>
        <div>
          <h2>What the teaching covers.</h2>
          <p>
            Frontend and cloud are taught as one job: a person who can build
            the screen and explain the service behind it.
          </p>
        </div>
      </div>
      <div class="tracks">
        {#each tracks as track}
          <article class="track" class:cloud={track.id === "cloud"}>
            <p class="kicker">{track.kicker}</p>
            <h3>{track.title}</h3>
            <p>{track.summary}</p>
            <ul>
              {#each track.points as point}
                <li>{point}</li>
              {/each}
            </ul>
          </article>
        {/each}
      </div>
    </div>
  </section>

  <section class="section" id="workshops">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">Workshops</p>
        <div>
          <h2>Four ways in, depending on the gap.</h2>
          <p>
            Start where the skill breaks. A career switch usually starts at
            JavaScript. A working frontend developer often needs the cloud
            path. Teams can book a review of one project instead of a full track.
          </p>
        </div>
      </div>
      <div class="workshops">
        {#each workshops as workshop}
          <article class="workshop">
            <span class="num">{workshop.number}</span>
            <div class="meta">
              <span class="tag">{workshop.track}</span>
              <div>{workshop.length}</div>
            </div>
            <div>
              <h3>{workshop.title}</h3>
              <p>{workshop.text}</p>
            </div>
          </article>
        {/each}
      </div>
      <div class="steps">
        {#each steps as step}
          <article class="step">
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        {/each}
      </div>
    </div>
  </section>

  <section class="section" id="work">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">Work</p>
        <div>
          <h2>Projects the lessons come from.</h2>
          <p>
            These are public builds on GitHub, used as teaching material. Each
            one is a place to slow down and see a decision: data model, deploy,
            test, or split.
          </p>
        </div>
      </div>
      <div class="filters" role="group" aria-label="Filter projects">
        {#each ["All", "Frontend", "Cloud"] as option}
          <button
            type="button"
            aria-pressed={projectFilter === option}
            on:click={() => (projectFilter = option)}
          >
            {option}
          </button>
        {/each}
      </div>
      <div class="cards">
        {#each visibleProjects as project}
          <a class="card" href={project.href} target="_blank" rel="noreferrer">
            <span class="tag">{project.track}</span>
            <h3>{project.title}</h3>
            <p>{project.text}</p>
            <span class="stack">{project.stack}</span>
            <span class="card-link">View on GitHub</span>
          </a>
        {/each}
      </div>
    </div>
  </section>

  <section class="section" id="about">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">About</p>
        <div>
          <h2>{profile.name}</h2>
        </div>
      </div>
      <div class="about-grid">
        <div class="about-copy">
          <p>
            Since May 2018 I have mentored Udacity’s Intermediate JavaScript,
            React, and Cloud &amp; DevOps (AWS) programs. The work is project
            review: thousands of submissions, and hundreds of stuck moments in
            JavaScript, React, and AWS, answered by explaining what is
            happening, how the piece is built, and why.
          </p>
          <p>
            The practice sits on that mentoring and on my own builds: React and
            Next.js interfaces, serverless APIs, pipelines, Kubernetes, Azure
            Bicep, and Bedrock agents. I also studied physics at Koç University
            and marketing, innovation, and management at Rotterdam School of
            Management.
          </p>
          <p>
            Training is one-to-one or in a small group. You bring the code, or
            we start from a brief that matches the skill you need.
          </p>
        </div>
        <aside class="about-side">
          <h3>Also on the record</h3>
          <ul>
            <li>Udacity Frontend Developer Nanodegree</li>
            <li>Ongoing study through Frontend Masters and Egghead</li>
            <li>
              Public code at
              <a href="https://github.com/frank3stein/" target="_blank" rel="noreferrer">github.com/frank3stein</a>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  </section>

  <Contact />
</main>
<footer class="site-footer">
  <div class="wrap">
    <p>Consultancy — frontend and cloud teaching. {profile.name}.</p>
  </div>
</footer>

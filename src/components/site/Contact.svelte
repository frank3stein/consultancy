<script>
  import { profile } from "../../content.js";

  let name = "";
  let email = "";
  let focus = "Frontend";
  let message = "";
  let opened = false;

  function submit(event) {
    event.preventDefault();
    const subject = encodeURIComponent(`Training enquiry — ${focus}`);
    const body = encodeURIComponent(
      `${message}\n\n— ${name}\n${email}\nFocus: ${focus}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    opened = true;
  }
</script>

<section class="section" id="contact">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">Contact</p>
      <div>
        <h2>Tell me what you want to be able to build.</h2>
        <p>
          A short note is enough: the skill, the deadline, and whether this is
          for you or a small group. I reply by email.
        </p>
      </div>
    </div>
    <div class="contact-grid">
      <div>
        <p>
          Write directly to
          <a href="mailto:{profile.email}">{profile.email}</a>
          or use the form. It opens your mail app with the message filled in.
        </p>
        <ul class="direct-links">
          {#each profile.links as link}
            <li>
              <a href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noreferrer" : undefined}>{link.label}</a>
            </li>
          {/each}
        </ul>
      </div>
      <form on:submit={submit}>
        <label>
          Name
          <input name="name" autocomplete="name" required bind:value={name} />
        </label>
        <label>
          Email
          <input name="email" type="email" autocomplete="email" required bind:value={email} />
        </label>
        <label>
          Focus
          <select name="focus" bind:value={focus}>
            <option>Frontend</option>
            <option>Cloud</option>
            <option>Frontend and cloud</option>
            <option>Project review</option>
          </select>
        </label>
        <label>
          What do you want to learn?
          <textarea name="message" required bind:value={message}></textarea>
        </label>
        <button type="submit">Write the email</button>
        {#if opened}
          <p class="note" role="status">
            Your mail app should be open. If it is not, send the same note to {profile.email}.
          </p>
        {/if}
      </form>
    </div>
  </div>
</section>

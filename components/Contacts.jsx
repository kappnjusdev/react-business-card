export default function Contacts() {
  return (
    <>
      <div id="links">
        <button className="github-btn">
          <a href="mailto:kappnjus@gmail.com" target="_blank">
            <img src="./images/mail-icon.png" />
            <span>Email</span>
          </a>
        </button>
        <button className="linkedin-btn">
          <a
            href="https://www.linkedin.com/in/justin-kappler-81aa46207/"
            target="_blank"
          >
            <img src="./images/linkedin-icon.png" />
            <span>LinkedIn</span>
          </a>
        </button>
      </div>
    </>
  );
}

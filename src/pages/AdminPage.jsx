import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import gradientBg from "../assets/bg_greidant.png";
import "./admin.css";

const loginFormState = {
  username: "",
  password: "",
};

const statusState = {
  type: "idle",
  message: "",
};

const readJson = async (response) => {
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error("The admin API is unavailable. Run the app with Vercel dev to use the admin inbox locally.");
  }
  return response.json();
};

const formatDate = (value) => {
  if (!value) {
    return "Not available";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleString();
};

const getInitials = (value) =>
  String(value || "A")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");

const truncate = (value, maxLength) => {
  const normalized = String(value || "").trim();

  if (normalized.length <= maxLength) {
    return normalized;
  }

  return `${normalized.slice(0, maxLength).trim()}...`;
};

const getReplyHref = (submission) => {
  if (!submission?.email) {
    return null;
  }

  const subject = submission.subject
    ? `Re: ${submission.subject}`
    : "Re: Portfolio enquiry";

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    submission.email,
  )}&su=${encodeURIComponent(subject)}`;
};

function AdminPage() {
  const [authState, setAuthState] = useState("loading");
  const [username, setUsername] = useState("");
  const [formData, setFormData] = useState(loginFormState);
  const [loginStatus, setLoginStatus] = useState(statusState);
  const [submissions, setSubmissions] = useState([]);
  const [selectedSubmissionId, setSelectedSubmissionId] = useState(null);
  const [search, setSearch] = useState("");
  const [mobileChatOpen, setMobileChatOpen] = useState(false);
  const [submissionsStatus, setSubmissionsStatus] = useState({
    type: "idle",
    message: "",
  });

  const loadSession = async () => {
    setAuthState("loading");

    try {
      const response = await fetch("/api/admin/session");
      const result = await readJson(response);

      if (!response.ok) {
        throw new Error(result.error || "Could not verify admin session.");
      }

      if (!result.authenticated) {
        setUsername("");
        setAuthState("unauthenticated");
        return false;
      }

      setUsername(result.username || "admin");
      setAuthState("authenticated");
      return true;
    } catch (error) {
      setLoginStatus({
        type: "error",
        message: error.message || "Could not verify admin session.",
      });
      setUsername("");
      setAuthState("unauthenticated");
      return false;
    }
  };

  const loadSubmissions = async () => {
    setSubmissionsStatus({
      type: "loading",
      message: "Loading submissions...",
    });

    try {
      const response = await fetch("/api/admin/submissions");
      const result = await readJson(response);

      if (response.status === 401) {
        setAuthState("unauthenticated");
        setSubmissions([]);
        setSelectedSubmissionId(null);
        setSubmissionsStatus(statusState);
        return;
      }

      if (!response.ok) {
        throw new Error(result.error || "Could not load submissions.");
      }

      const nextSubmissions = result.submissions || [];
      setSubmissions(nextSubmissions);
      setSelectedSubmissionId((current) => {
        if (
          current &&
          nextSubmissions.some((submission) => submission.id === current)
        ) {
          return current;
        }

        return nextSubmissions[0]?.id || null;
      });
      setSubmissionsStatus(statusState);
    } catch (error) {
      setSubmissions([]);
      setSelectedSubmissionId(null);
      setSubmissionsStatus({
        type: "error",
        message: error.message || "Could not load submissions.",
      });
    }
  };

  useEffect(() => {
    let mounted = true;

    (async () => {
      const isAuthenticated = await loadSession();

      if (mounted && isAuthenticated) {
        await loadSubmissions();
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const handleChange = ({ target }) => {
    const { name, value } = target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoginStatus({
      type: "loading",
      message: "Signing in...",
    });

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const result = await readJson(response);

      if (!response.ok) {
        throw new Error(result.error || "Login failed.");
      }

      setFormData(loginFormState);
      setLoginStatus(statusState);
      setUsername(result.username || formData.username);
      setAuthState("authenticated");
      await loadSubmissions();
    } catch (error) {
      setLoginStatus({
        type: "error",
        message: error.message || "Login failed.",
      });
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
      });
    } finally {
      setUsername("");
      setSubmissions([]);
      setSelectedSubmissionId(null);
      setAuthState("unauthenticated");
      setLoginStatus(statusState);
      setSubmissionsStatus(statusState);
    }
  };

  const selectedSubmission = submissions.find((submission) => submission.id === selectedSubmissionId) || null;
  const replyHref = getReplyHref(selectedSubmission);
  const visibleSubmissions = submissions.filter((submission) =>
    [submission.name, submission.email, submission.subject, submission.message]
      .some((value) => String(value || "").toLowerCase().includes(search.toLowerCase().trim())),
  );

  return (
    <div className="admin-shell">
      <div className="admin-shell__bg">
        <img
          className="admin-shell__bg-image"
          src={gradientBg}
          alt="Admin background gradient"
        />
      </div>
      <main className="admin-layout">
        <header className="admin-topbar">
          <div className="admin-brand">
            <div className="admin-brand__mark">BV</div>
            <div>
              <p className="admin-brand__eyebrow">Bala Vigness</p>
              <p className="admin-brand__label">Portfolio Admin</p>
            </div>
          </div>
          <div className="admin-hero__actions">
            <Link to="/" className="admin-link">
              Back to portfolio
            </Link>
            {authState === "authenticated" ? (
              <button
                type="button"
                className="admin-button admin-button--ghost"
                onClick={handleLogout}
              >
                Logout
              </button>
            ) : null}
          </div>
        </header>

        {authState === "loading" ? (
          <section className="admin-session-loading" role="status" aria-live="polite">
            <span className="admin-session-loading__spinner" aria-hidden="true" />
            <p>Opening your inbox...</p>
          </section>
        ) : authState === "unauthenticated" ? (
          <section className="admin-card admin-login">
            <div>
              <p className="admin-card__eyebrow">Admin Login</p>
              <h2>Sign in to open the inbox</h2>
              <p className="admin-card__copy">
                Use the `ADMIN_USERNAME` and `ADMIN_PASSWORD` values configured
                in your environment.
              </p>
            </div>

            <form className="admin-form" onSubmit={handleLogin}>
              <label className="admin-field">
                <span>Username</span>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  autoComplete="username"
                  required
                />
              </label>
              <label className="admin-field">
                <span>Password</span>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />
              </label>
              <button
                type="submit"
                className="admin-button"
                disabled={
                  loginStatus.type === "loading" || authState === "loading"
                }
              >
                {loginStatus.type === "loading" || authState === "loading"
                  ? "Signing in..."
                  : "Enter admin"}
              </button>
              <p
                className={`admin-status ${
                  loginStatus.type === "error" ? "admin-status--error" : ""
                }`}
              >
                {loginStatus.message}
              </p>
            </form>
          </section>
        ) : (
          <section className={`admin-dashboard ${mobileChatOpen ? "admin-dashboard--chat-open" : ""}`}>
            <section className="admin-inbox" aria-label="Contact inbox">
              <aside className="admin-inbox__list">
                <div className="admin-list-heading">
                  <div><p className="admin-card__eyebrow">PORTFOLIO INBOX</p><h1>Messages <span>{submissions.length}</span></h1></div>
                  <button type="button" className="admin-icon-button" onClick={loadSubmissions} disabled={submissionsStatus.type === "loading"} aria-label="Refresh inbox" title="Refresh inbox">↻</button>
                </div>
                <label className="admin-search"><span aria-hidden="true">⌕</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search messages" aria-label="Search messages" /></label>
                <div className="admin-list-caption">ALL MESSAGES <span>{visibleSubmissions.length}</span></div>
                {submissionsStatus.message && <p className={`admin-list-status ${submissionsStatus.type === "error" ? "admin-status--error" : ""}`} role="status">{submissionsStatus.message}</p>}
                <div className="admin-thread-list">
                  {visibleSubmissions.map((submission) => (
                    <button key={submission.id} type="button" className={`admin-thread ${submission.id === selectedSubmission?.id ? "admin-thread--active" : ""}`} onClick={() => { setSelectedSubmissionId(submission.id); setMobileChatOpen(true); }}>
                      <div className="admin-thread__avatar">{getInitials(submission.name)}</div>
                      <div className="admin-thread__content">
                        <div className="admin-thread__row"><strong>{submission.name || "Unknown sender"}</strong><time>{formatDate(submission.createdAt || submission.receivedAt)}</time></div>
                        <p>{submission.subject || "No subject"}</p>
                        <small>{truncate(submission.message, 80) || "No message body."}</small>
                      </div>
                    </button>
                  ))}
                  {!visibleSubmissions.length && submissionsStatus.type !== "loading" && <p className="admin-list-empty">{search ? "No messages match your search." : "No contact submissions yet."}</p>}
                </div>
                <div className="admin-list-footer"><span className="admin-online-dot" /> Signed in as {username}</div>
              </aside>
              <section className="admin-inbox__detail" aria-label="Selected message">
                {selectedSubmission ? <>
                  <header className="admin-chat-header">
                    <button type="button" className="admin-back" onClick={() => setMobileChatOpen(false)} aria-label="Back to messages">←</button>
                    <div className="admin-thread__avatar">{getInitials(selectedSubmission.name)}</div>
                    <div className="admin-chat-contact"><h2>{selectedSubmission.name || "Unknown sender"}</h2><p>{selectedSubmission.email || "No email provided"}</p></div>
                    {replyHref && <a className="admin-reply" href={replyHref} target="_blank" rel="noreferrer">Reply in Gmail <span aria-hidden="true">↗</span></a>}
                  </header>
                  <div className="admin-chat-body">
                    <div className="admin-date-pill">{formatDate(selectedSubmission.createdAt || selectedSubmission.receivedAt)}</div>
                    <div className="admin-message-bubble"><span className="admin-message-label">{selectedSubmission.subject || "No subject"}</span><p>{selectedSubmission.message || "No message body."}</p><time>{formatDate(selectedSubmission.createdAt || selectedSubmission.receivedAt)}</time></div>
                    <div className="admin-chat-info">Portfolio enquiry · IP: {selectedSubmission.ipAddress || "Unknown"}</div>
                  </div>
                  <footer className="admin-chat-footer"><span>Continue this conversation by email</span>{replyHref ? <a href={replyHref} target="_blank" rel="noreferrer">Reply in Gmail ↗</a> : <span>No email provided</span>}</footer>
                </> : <div className="admin-chat-empty"><div className="admin-chat-empty__icon">✉</div><h2>Your inbox, all in one place.</h2><p>Select a message to read the enquiry and reply by email.</p></div>}
              </section>
            </section>
          </section>
        )}
      </main>
    </div>
  );
}

export default AdminPage;

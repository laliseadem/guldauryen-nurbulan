"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Award,
  FolderKanban,
  Inbox,
  LogOut,
  Pencil,
  Plus,
  Trash2,
  Lock,
  ArrowLeft,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

interface MessageItem {
  id: number;
  name: string;
  email: string;
  organisation: string;
  message: string;
  createdAt: string;
}

interface ProjectItem {
  id: number;
  title: string;
  role: string;
  timeframe: string;
  association: string;
  summary: string;
  link: string;
  sortOrder: number;
}

interface CertificationItem {
  id: number;
  title: string;
  issuer: string;
  dateLabel: string;
  credentialId: string;
  credentialUrl: string;
  description: string;
  sortOrder: number;
}

type TabKey = "messages" | "projects" | "certifications";

const EMPTY_PROJECT = {
  title: "",
  role: "",
  timeframe: "",
  association: "",
  summary: "",
  link: "",
  sortOrder: 0,
};

const EMPTY_CERT = {
  title: "",
  issuer: "",
  dateLabel: "",
  credentialId: "",
  credentialUrl: "",
  description: "",
  sortOrder: 0,
};

export function AdminDashboard({
  initialAuthenticated,
  dbConfigured,
  authConfigured,
}: {
  initialAuthenticated: boolean;
  dbConfigured: boolean;
  authConfigured: boolean;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<TabKey>("messages");
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [certifications, setCertifications] = useState<CertificationItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Project form state
  const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT);

  // Certification form state
  const [editingCertId, setEditingCertId] = useState<number | null>(null);
  const [certForm, setCertForm] = useState(EMPTY_CERT);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [msgRes, projRes, certRes] = await Promise.all([
        fetch("/api/admin/messages"),
        fetch("/api/admin/projects"),
        fetch("/api/admin/certifications"),
      ]);

      if (msgRes.status === 401) {
        setAuthenticated(false);
        return;
      }

      if (msgRes.ok) {
        const d = (await msgRes.json()) as { items?: MessageItem[] };
        setMessages(d.items ?? []);
      }
      if (projRes.ok) {
        const d = (await projRes.json()) as { items?: ProjectItem[] };
        setProjects(d.items ?? []);
      }
      if (certRes.ok) {
        const d = (await certRes.json()) as { items?: CertificationItem[] };
        setCertifications(d.items ?? []);
      }
    } catch {
      setNotice({
        type: "error",
        text: "Could not load records. Check your database connection.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated && dbConfigured) {
      void loadAll();
    }
  }, [authenticated, dbConfigured, loadAll]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setLoginError(data.error || "Sign in failed.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setMessages([]);
    setProjects([]);
    setCertifications([]);
  };

  const deleteMessage = async (id: number) => {
    const res = await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
      setNotice({ type: "success", text: "Message deleted." });
    } else {
      setNotice({ type: "error", text: "Failed to delete message." });
    }
  };

  const submitProject = async (e: FormEvent) => {
    e.preventDefault();
    setNotice(null);
    const isEdit = editingProjectId !== null;
    const url = isEdit
      ? `/api/admin/projects/${editingProjectId}`
      : "/api/admin/projects";
    const res = await fetch(url, {
      method: isEdit ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(projectForm),
    });
    const data = (await res.json().catch(() => ({}))) as {
      item?: ProjectItem;
      error?: string;
    };
    if (!res.ok || !data.item) {
      setNotice({
        type: "error",
        text: data.error || "Could not save project.",
      });
      return;
    }
    if (isEdit) {
      setProjects((prev) =>
        prev.map((p) => (p.id === data.item!.id ? data.item! : p))
      );
      setNotice({ type: "success", text: "Project updated." });
    } else {
      setProjects((prev) => [data.item!, ...prev]);
      setNotice({ type: "success", text: "Project added." });
    }
    setEditingProjectId(null);
    setProjectForm(EMPTY_PROJECT);
  };

  const deleteProject = async (id: number) => {
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      setNotice({ type: "success", text: "Project deleted." });
    } else {
      setNotice({ type: "error", text: "Failed to delete project." });
    }
  };

  const submitCert = async (e: FormEvent) => {
    e.preventDefault();
    setNotice(null);
    const isEdit = editingCertId !== null;
    const url = isEdit
      ? `/api/admin/certifications/${editingCertId}`
      : "/api/admin/certifications";
    const res = await fetch(url, {
      method: isEdit ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(certForm),
    });
    const data = (await res.json().catch(() => ({}))) as {
      item?: CertificationItem;
      error?: string;
    };
    if (!res.ok || !data.item) {
      setNotice({
        type: "error",
        text: data.error || "Could not save certification.",
      });
      return;
    }
    if (isEdit) {
      setCertifications((prev) =>
        prev.map((c) => (c.id === data.item!.id ? data.item! : c))
      );
      setNotice({ type: "success", text: "Certification updated." });
    } else {
      setCertifications((prev) => [data.item!, ...prev]);
      setNotice({ type: "success", text: "Certification added." });
    }
    setEditingCertId(null);
    setCertForm(EMPTY_CERT);
  };

  const deleteCert = async (id: number) => {
    const res = await fetch(`/api/admin/certifications/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setCertifications((prev) => prev.filter((c) => c.id !== id));
      setNotice({ type: "success", text: "Certification deleted." });
    } else {
      setNotice({ type: "error", text: "Failed to delete certification." });
    }
  };

  const inputCls =
    "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-navy-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100";

  if (!authenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 dark:bg-navy-950">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-navy-900">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-teal-300 dark:bg-teal-500/15">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display text-xl font-bold text-navy-900 dark:text-white">
                Portfolio Admin
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Sign in to manage messages, projects &amp; certifications
              </p>
            </div>
          </div>

          {!authConfigured && (
            <div className="mb-5 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Set <code>ADMIN_PASSWORD</code> and <code>SESSION_SECRET</code>{" "}
                in your environment variables to enable admin sign-in.
              </span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-medium text-navy-900 dark:text-slate-200"
              >
                Admin password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className={inputCls}
              />
            </div>

            {loginError && (
              <p
                role="alert"
                className="text-xs font-medium text-rose-600 dark:text-rose-400"
              >
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn || !authConfigured}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800 disabled:opacity-60 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
            >
              {loggingIn && <Loader2 className="h-4 w-4 animate-spin" />}
              Sign In
            </button>
          </form>

          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to portfolio
          </Link>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-navy-900">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="font-display text-lg font-bold text-navy-900 dark:text-white">
              Admin Dashboard
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Guldauryen Nurbulan Portfolio
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-teal-500/50 dark:border-slate-700 dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 dark:bg-slate-800 dark:hover:bg-slate-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {!dbConfigured && (
          <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              <code>DATABASE_URL</code> is not configured yet. Connect Neon
              Postgres and run migrations to read messages and manage projects /
              certifications.
            </span>
          </div>
        )}

        {notice && (
          <div
            role="status"
            className={`mb-6 flex items-center gap-2 rounded-xl border p-3.5 text-sm ${
              notice.type === "success"
                ? "border-teal-200 bg-teal-50 text-teal-900 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-200"
                : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200"
            }`}
          >
            {notice.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            {notice.text}
          </div>
        )}

        <div className="mb-6 flex flex-wrap gap-2">
          {(
            [
              {
                key: "messages",
                label: `Messages (${messages.length})`,
                icon: Inbox,
              },
              {
                key: "projects",
                label: `Projects (${projects.length})`,
                icon: FolderKanban,
              },
              {
                key: "certifications",
                label: `Certifications (${certifications.length})`,
                icon: Award,
              },
            ] as const
          ).map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setActiveTab(key);
                setNotice(null);
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeTab === key
                  ? "bg-navy-900 text-white dark:bg-teal-500 dark:text-navy-950"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-teal-500/50 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {loading && (
          <div className="flex items-center gap-2 py-8 text-sm text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading…
          </div>
        )}

        {activeTab === "messages" && !loading && (
          <div className="space-y-4">
            {messages.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-400">
                No contact messages yet.
              </div>
            ) : (
              messages.map((msg) => (
                <article
                  key={msg.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-navy-900"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="font-semibold text-navy-900 dark:text-white">
                        {msg.name}
                        {msg.organisation && (
                          <span className="ml-2 text-xs font-normal text-slate-500 dark:text-slate-400">
                            · {msg.organisation}
                          </span>
                        )}
                      </h2>
                      <a
                        href={`mailto:${msg.email}`}
                        className="text-xs font-medium text-teal-600 hover:underline dark:text-teal-400"
                      >
                        {msg.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {new Date(msg.createdAt).toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => void deleteMessage(msg.id)}
                        aria-label={`Delete message from ${msg.name}`}
                        className="inline-flex items-center gap-1 rounded-md border border-rose-200 px-2.5 py-1 text-xs font-medium text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {msg.message}
                  </p>
                </article>
              ))
            )}
          </div>
        )}

        {activeTab === "projects" && !loading && (
          <div className="grid gap-6 lg:grid-cols-5">
            <form
              onSubmit={submitProject}
              className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-navy-900"
            >
              <h2 className="mb-4 flex items-center gap-2 font-display text-base font-bold text-navy-900 dark:text-white">
                <Plus className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                {editingProjectId ? "Edit Project" : "Add Project"}
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Title *
                  </label>
                  <input
                    required
                    value={projectForm.title}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, title: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Role
                    </label>
                    <input
                      value={projectForm.role}
                      onChange={(e) =>
                        setProjectForm({ ...projectForm, role: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Timeframe
                    </label>
                    <input
                      value={projectForm.timeframe}
                      onChange={(e) =>
                        setProjectForm({
                          ...projectForm,
                          timeframe: e.target.value,
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Association
                  </label>
                  <input
                    value={projectForm.association}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        association: e.target.value,
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Summary *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={projectForm.summary}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        summary: e.target.value,
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Link (optional https://...)
                  </label>
                  <input
                    type="url"
                    value={projectForm.link}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, link: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
                  >
                    {editingProjectId ? "Save Changes" : "Add Project"}
                  </button>
                  {editingProjectId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProjectId(null);
                        setProjectForm(EMPTY_PROJECT);
                      }}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </form>

            <div className="space-y-3 lg:col-span-3">
              {projects.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-400">
                  No projects in database yet.
                </div>
              ) : (
                projects.map((p) => (
                  <article
                    key={p.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-navy-900"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-navy-900 dark:text-white">
                          {p.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {[p.role, p.timeframe, p.association]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProjectId(p.id);
                            setProjectForm({
                              title: p.title,
                              role: p.role,
                              timeframe: p.timeframe,
                              association: p.association,
                              summary: p.summary,
                              link: p.link,
                              sortOrder: p.sortOrder,
                            });
                          }}
                          aria-label={`Edit ${p.title}`}
                          className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:border-teal-500/50 dark:border-slate-700 dark:text-slate-300"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void deleteProject(p.id)}
                          aria-label={`Delete ${p.title}`}
                          className="rounded-md border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {p.summary}
                    </p>
                  </article>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === "certifications" && !loading && (
          <div className="grid gap-6 lg:grid-cols-5">
            <form
              onSubmit={submitCert}
              className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-navy-900"
            >
              <h2 className="mb-4 flex items-center gap-2 font-display text-base font-bold text-navy-900 dark:text-white">
                <Plus className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                {editingCertId ? "Edit Certification" : "Add Certification"}
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Title *
                  </label>
                  <input
                    required
                    value={certForm.title}
                    onChange={(e) =>
                      setCertForm({ ...certForm, title: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Issuer
                  </label>
                  <input
                    value={certForm.issuer}
                    onChange={(e) =>
                      setCertForm({ ...certForm, issuer: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Issue date
                    </label>
                    <input
                      value={certForm.dateLabel}
                      onChange={(e) =>
                        setCertForm({ ...certForm, dateLabel: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Credential ID
                    </label>
                    <input
                      value={certForm.credentialId}
                      onChange={(e) =>
                        setCertForm({
                          ...certForm,
                          credentialId: e.target.value,
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Credential URL (optional)
                  </label>
                  <input
                    type="url"
                    value={certForm.credentialUrl}
                    onChange={(e) =>
                      setCertForm({
                        ...certForm,
                        credentialUrl: e.target.value,
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={certForm.description}
                    onChange={(e) =>
                      setCertForm({ ...certForm, description: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
                  >
                    {editingCertId ? "Save Changes" : "Add Certification"}
                  </button>
                  {editingCertId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCertId(null);
                        setCertForm(EMPTY_CERT);
                      }}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </form>

            <div className="space-y-3 lg:col-span-3">
              {certifications.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-400">
                  No certifications in database yet.
                </div>
              ) : (
                certifications.map((c) => (
                  <article
                    key={c.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-navy-900"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-navy-900 dark:text-white">
                          {c.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {[c.issuer, c.dateLabel].filter(Boolean).join(" · ")}
                        </p>
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingCertId(c.id);
                            setCertForm({
                              title: c.title,
                              issuer: c.issuer,
                              dateLabel: c.dateLabel,
                              credentialId: c.credentialId,
                              credentialUrl: c.credentialUrl,
                              description: c.description,
                              sortOrder: c.sortOrder,
                            });
                          }}
                          aria-label={`Edit ${c.title}`}
                          className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:border-teal-500/50 dark:border-slate-700 dark:text-slate-300"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void deleteCert(c.id)}
                          aria-label={`Delete ${c.title}`}
                          className="rounded-md border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    {c.description && (
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {c.description}
                      </p>
                    )}
                  </article>
                ))
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

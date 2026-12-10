"use client";

import { useState, type FormEvent } from "react";
import { Heart, MessageCircle } from "lucide-react";
import { submitArticleComment } from "@/lib/inquiries.functions";
import { createMailtoSubmission } from "@/lib/contact-links";

type Comment = { name: string; message: string };

export function ArticleEngagement({ slug }: { slug: string }) {
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [sending, setSending] = useState(false);
  const [commentError, setCommentError] = useState(false);
  const [mailtoFallback, setMailtoFallback] = useState<string>();

  async function addComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !message) return;
    setSending(true);
    setCommentError(false);
    try {
      await submitArticleComment({ slug, name, message, source_url: window.location.href, website: String(data.get("website") ?? "") });
      setComments((current) => [...current, { name, message }]);
      form.reset();
    } catch {
      setCommentError(true);
      setMailtoFallback(createMailtoSubmission("Growmati article comment", { article: slug, name, message, source_url: window.location.href }));
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="article-engagement" aria-labelledby="article-discussion-title">
      <button className={`article-like${liked ? " is-liked" : ""}`} type="button" onClick={() => setLiked((value) => !value)} aria-pressed={liked}>
        <Heart size={18} fill={liked ? "currentColor" : "none"} /> {liked ? "Liked" : "Like this insight"}
      </button>
      <div className="article-comments">
        <h2 id="article-discussion-title"><MessageCircle size={20} /> Join the conversation</h2>
        <p>Share a thoughtful response to this field note.</p>
        <form onSubmit={addComment}>
          <label>Name<input name="name" autoComplete="name" required maxLength={80} /></label>
          <label>Comment<textarea name="message" required rows={4} maxLength={1200} /></label>
          <input name="website" className="honeypot hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="pill-link" type="submit" disabled={sending}>{sending ? "Sending…" : "Post comment"}</button>
        </form>
        {commentError && <p role="alert">We couldn’t send your comment. <a href={mailtoFallback || "mailto:info.growmati@gmail.com"}>Open an email to info.growmati@gmail.com</a>.</p>}
        <div className="article-comment-list" aria-live="polite">
          {comments.length === 0 ? <p className="article-empty-comments">No comments yet. Start the conversation.</p> : comments.map((comment, index) => (
            <article className="article-comment" key={`${slug}-${index}`}>
              <strong>{comment.name}</strong><p>{comment.message}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

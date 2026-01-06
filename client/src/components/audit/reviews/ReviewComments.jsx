import React, { useState, useEffect } from 'react';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './ReviewComments.css';

const ReviewComments = ({ reviewId }) => {
  const { showSuccess, showError } = useNotification();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadComments();
  }, [reviewId]);

  const loadComments = async () => {
    try {
      setLoading(true);
      const response = await auditService.getReviewById(reviewId);
      setComments(response.data.comments || []);
    } catch (error) {
      showError('Failed to load comments');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setSaving(true);
    try {
      await auditService.addReviewComment(reviewId, { comment: newComment });
      showSuccess('Comment added successfully');
      setNewComment('');
      loadComments();
    } catch (error) {
      showError('Failed to add comment');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="review-comments">
      <h3>Comments</h3>
      
      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="no-comments">No comments yet</p>
        ) : (
          comments.map((comment, index) => (
            <div key={index} className="comment-item">
              <div className="comment-header">
                <span className="comment-author">{comment.author}</span>
                <span className="comment-date">{new Date(comment.timestamp).toLocaleString()}</span>
              </div>
              <div className="comment-text">{comment.comment}</div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSubmit} className="comment-form">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          rows="3"
          className="comment-input"
        />
        <button type="submit" className="btn btn-primary" disabled={saving || !newComment.trim()}>
          {saving ? 'Adding...' : 'Add Comment'}
        </button>
      </form>
    </div>
  );
};

export default ReviewComments;

import http from './http'

export function getComments(postId) {
  return http.get('/api/comments/list', { params: { postId } })
}

export function createComment(data) {
  return http.post('/api/comments/create', data)
}

export function deleteComment(id) {
  return http.delete(`/api/comments/${id}`)
}

import './index.css'

const BlogItem = props => {
  const {blogdetails} = props
  const {title, description, publishedDate} = blogdetails

  return (
    <div className="blog_project_list">
      <div className="blog_header">
        <h1>{title}</h1>
        <p>{publishedDate} </p>
      </div>
      <p>{description}</p>
    </div>
  )
}

export default BlogItem

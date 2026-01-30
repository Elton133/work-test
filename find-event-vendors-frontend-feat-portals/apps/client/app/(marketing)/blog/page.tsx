import BlogClientPage from "./components/blog-client-page"
import { getBlogs } from "../../../lib/blog-services"

export default async function BlogPage() {
  const blogs = await getBlogs()

  return <BlogClientPage blogs={blogs} />
}

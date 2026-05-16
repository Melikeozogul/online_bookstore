import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8 text-center py-5">
          <div className="display-1 fw-semibold lb-404">404</div>
          <h1 className="h2 mt-3">Page not found</h1>
          <p className="text-secondary lead mb-4">
            The route you requested does not exist in this prototype router configuration.
          </p>
          <div className="d-flex flex-column flex-sm-row gap-2 justify-content-center">
            <Link className="btn btn-primary btn-lg rounded-pill px-4" to="/">
              Go home
            </Link>
            <Link className="btn btn-outline-secondary btn-lg rounded-pill px-4" to="/books">
              Browse books
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

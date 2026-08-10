import { useFormik } from 'formik'
import * as Yup from 'yup'

function LibraryValidation() {
  const formik = useFormik({
    initialValues: {
      name: '',
      email: ''
    },

    validationSchema: Yup.object({
      name: Yup.string()
        .required('Name is required'),

      email: Yup.string()
        .email('Invalid email')
        .required('Email is required')
    }),

    onSubmit: (values) => {
      alert('Form submitted')
      console.log(values)
    }
  })

  return (
    <div className="card">
      <div className="card-body">
        <h2>Library Form Validation</h2>

        <form onSubmit={formik.handleSubmit}>
          <div className="mb-3">
            <label>Name</label>

            <input
              type="text"
              name="name"
              className="form-control"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            {formik.touched.name && formik.errors.name && (
              <small className="text-danger">
                {formik.errors.name}
              </small>
            )}
          </div>

          <div className="mb-3">
            <label>Email</label>

            <input
              type="email"
              name="email"
              className="form-control"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            {formik.touched.email && formik.errors.email && (
              <small className="text-danger">
                {formik.errors.email}
              </small>
            )}
          </div>

          <button type="submit" className="btn btn-success">
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}

export default LibraryValidation
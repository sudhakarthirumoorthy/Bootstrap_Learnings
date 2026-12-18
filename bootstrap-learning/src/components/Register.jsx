import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({

  name: yup.string()
    .required("Name is required")
    .min(3, "Minimum 3 characters"),

  email: yup.string()
    .email("Invalid email")
    .required("Email is required"),

  password: yup.string()
    .required("Password is required")
    .min(8, "Minimum 8 characters")

});

function Register() {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema)  

  });

  const onSubmit = (data) => {
    alert("Validation successful!");
  };

  return (
    <div className="container mt-5">

      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>

        <label>Name</label>
        <input
          className="form-control"
          {...register("name")}
        />
        <p className="text-danger">
          {errors.name?.message}
        </p>

        <label>Email</label>
        <input
          type="email"
          className="form-control"
          {...register("email")}
        />
        <p className="text-danger">
          {errors.email?.message}
        </p>

        <label>Password</label>
        <input
          type="password"
          className="form-control"
          {...register("password")}
        />
        <p className="text-danger">
          {errors.password?.message}
        </p>

        <button className="btn btn-primary" type="submit">
          Register
        </button>

      </form>

    </div>
  );
}

export default Register;

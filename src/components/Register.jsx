import { useForm } from 'react-hook-form'
import { useState } from 'react';

function Register(){

    const { register,handleSubmit,formState:{errors},reset } = useForm();
    const [users, setUsers] = useState([]);

    const onSubmit = (obj) => {
        console.log(obj)
        setUsers([...users, obj])
        reset()
    }

    const validateYear = (value) => {
        const year = new Date(value).getFullYear();
        if (year < 2020) {
            return "Year of birth should not be before 2020";
        }
        return true;
    }

    return(
        <div className="flex flex-col gap-5 p-10 items-center h-screen">
            <div className='bg-pink-500 w-full p-10'>
                <h1>User registration form</h1>
                <form className="flex flex-col gap-2 items-center"onSubmit={handleSubmit(onSubmit)}>
                  <input type="text"
                        className='bg-green-400 w-[200px]'
                        {...register("FirstName",
                        {required:true,minLength:4,maxLength:6})}
                        placeholder="Enter First Name" />
                    {errors.FirstName?.type === "required" &&
                        <p className='text-white'>First Name is required</p>}
                    {errors.FirstName?.type === "minLength" &&
                        <p className='text-white'>First Name must be at least 4 characters</p>}
                    {errors.FirstName?.type === "maxLength" &&
                        <p className='text-red-500'>First Name must be at most 6 characters</p>}
                    <input type="text"
                        className='bg-green-400 w-[200px]'
                        placeholder="Enter Last Name"
                        {...register("LastName",
                        {required:true,minLength:4,maxLength:6})}/>
                    {errors.LastName?.type === "required" &&
                        <p className='text-white'>Last Name is required</p>}
                    {errors.LastName?.type === "minLength" &&
                        <p className='text-white'>Last Name must be at least 4 characters</p>}
                    {errors.LastName?.type === "maxLength" &&
                        <p className='text-white'>Last Name must be at most 6 characters</p>}

                    <input type="email"
                        className='bg-green-400 w-[200px]'
                        placeholder="Enter your email"
                        {...register("email",{required:true})}/>

                    {errors.email?.type === "required" &&
                        <p className='text-white'>Email is required</p>}

                    <input type="date"
                        className='bg-green-400 w-[200px]'
                        {...register("date",
                        {required:true, validate:validateYear})}/>

                    {errors.date?.type === "required" &&
                        <p className='text-white'>Date is required</p>}

                    {errors.date?.message &&
                        <p className='text-white'>
                            {errors.date.message}
                        </p>}

                    <button type="submit"
                        className="bg-blue-500 text-white rounded w-[200px]">
                        Add new User
                    </button>
                </form>
            </div>

            <div className="flex flex-col gap-2 bg-pink-500 w-full p-10">
                <h1>List of users</h1>

                <table className="border border-black" cellPadding={10}>
                    <thead>
                        <tr>
                            <th>FirstName</th>
                            <th>LastName</th>
                            <th>Email</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((obj,index)=>(
                            <tr key={index}
                                className="border border-black">
                                <td>{obj.FirstName}</td>
                                <td>{obj.LastName}</td>
                                <td>{obj.email}</td>
                                <td>{obj.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Register;
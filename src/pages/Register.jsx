import AuthForm from '../components/AuthForm';
import Navbar from '../components/Navbar';

export default function Register() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-indigo-100">
      <Navbar />

      <div className="min-h-screen flex items-center justify-center px-4 p-20">
        <div className="max-w-5xl w-full bg-white shadow-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row">
          
          <div className="hidden md:flex w-1/2 bg-gradient-to-br from-blue-600 to-indigo-700 items-center justify-center p-8">
            <img
              src="https://img.freepik.com/free-vector/register-concept-illustration_114360-7875.jpg"
              alt="Register Illustration"
              className="w-4/5 drop-shadow-xl"
            />
          </div>

          <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
            <AuthForm isLogin={false} />
          </div>
        </div>
      </div>
    </div>
  );
}

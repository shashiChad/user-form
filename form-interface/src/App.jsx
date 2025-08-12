import { useState } from 'react'
import UserForm from './components/UserForm'
import SubmissionsList from './components/SubmissionsList';
import useLocalStorage from './hooks/useLocalStorage';

export default function App(){
    const [form, setForm] = useState({
      message:"",
    });
    const [submissions, setSubmissions] = useLocalStorage([]);
    const [savedToast, setsavedToast] = useState(false)

    const handleChange = (e) => setForm({...form,[e.target.name]: e.target.value})
    const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.message.trim()) return alert('Message is required')
    setSubmissions([{ ...form, id: Date.now() }, ...submissions])
    clearForm()
    setSavedToast(true)
    setTimeout(() => setSavedToast(false), 1500)
  }
  const clearForm = () => setForm({ message: '' })
  const clearAll = () => setSubmissions([])
  const deleteSubmission = (id) => setSubmissions(submissions.filter(s => s.id !== id));
   return (
    
<div className="min-h-screen bg-slate-50 flex items-start justify-center py-12 px-4">
<div className="w-full max-w-5xl bg-white shadow-md rounded-2xl p-8">
<h1 className="text-2xl font-semibold mb-4">Simple User Form</h1>
<div className="flex gap-6">
<div className="w-1/2">
<UserForm 
form={form} 
handleChange={handleChange} 
handleSubmit={handleSubmit} 
clearAll={clearAll} 
clearForm={clearForm}/>
        {savedToast && <div className="mt-4 text-sm text-green-700">Saved — refresh and you'll still see it.</div>}
                <hr className="my-6" />
                </div>
<div className="w-1/2">
<SubmissionsList 
submissions={submissions} deleteSubmission={deleteSubmission}/>
</div>
</div>
      </div>
      </div>
    
  )
}


  



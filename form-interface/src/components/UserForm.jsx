import React from 'react'

export default function UserForm ({form, handleChange, handleSubmit, clearAll,clearForm}){
  return (
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
        
        <div>
            <label className="block text-sm font-medium text-slate-700">Message</label>
            <textarea 
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            className="mt-1 block w-full rounded-lg border border-slate-200 p-2 focus:outline-none focus:ring-2 focus:ring-sky-300"
            placeholder="write here....."
            />
        </div>
        <div className="flex items-center gap-3"> 
    <button 
    type="submit" 
    className="px-4 py-2 rounded-lg bg-sky-600 text-white font-medium hover:bg-sky-700">
    Submit
    </button>
    <button
    type="button"
    onClick={clearForm}
    className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700"
    >
    Reset 
    </button>
     <button
     type="button"
     onClick={clearAll}
     className="ml-auto text-sm text-red-600"
     >
        Clear All 
     </button>
       </div>
      </form>
  )

}
  


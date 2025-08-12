import React from 'react'

export default function SubmissionsList({submissions = [], deleteSubmission}){
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-medium">
          Saved Message
        </h2>
        <span className="text-sm text-slate-500">
         {SubmissionsList.length}total
        </span>
      </div>
      {submissions.length === 0 ?(
        <p className="text-sm text-slate-500">please submit the form!!</p>
      ): (
        <ul className="space-y-3">
          {submissions.map(s => (
            <li 
            key={s.id} 
            className="p-3 rounded-lg border border-slate-100 bg-slate-50"
            >
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <div className="mt-2 text-sm text-slate-700 whitespace-pre-wrap">{s.message}</div>
                </div>
                <div className="text-right">
                  <button 
                  onClick={() => deleteSubmission(s.id)} 
                  className="text-xs text-red-600">Delete</button>
                </div>
              </div>
            </li>
            ) )}
        </ul>
      )}
    </div>
  );
}
  



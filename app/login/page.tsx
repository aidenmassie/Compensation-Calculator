import LoginForm from '@/app/ui/login-form';
import { Suspense } from 'react';

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="flex bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
          <div>
            <Suspense>
              <LoginForm />
            </Suspense>
          </div>
        </div>
      </div>
  )
}

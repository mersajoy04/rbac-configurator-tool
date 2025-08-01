'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';

export default function ChoosePage() {
  const supabase = createClient();
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUserEmail(user?.email || null);
    };

    fetchUser();
  }, [supabase]);

  return (
    <div className="p-6 max-w-md mx-auto mt-20 bg-white rounded-xl shadow-md">
      <h1 className="text-xl font-bold mb-4">Welcome!</h1>
      <p className="text-sm mb-4">Logged in as: {userEmail || 'Loading...'}</p>

      <div className="space-y-2">
        <button className="w-full bg-green-500 text-white py-2 rounded">
          View Permissions
        </button>
        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Assign Roles
        </button>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";

import api from "../../../api/axios";



export default function RecentActivity() {
    const [data, setData] = useState([]);

  const [loading, setLoading] = useState(true);



  useEffect(() => {

    getRecentActivity();


  }, []);

   const getRecentActivity = async () => {

    try {

      const res = await api.get("/UserDashboard/RecentActivity");

      console.log(res.data);

      setData(res.data.data ?? []);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }

  };
    if (loading) {

    return (

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 text-center">

        Loading...

      </div>

    );

  }

return (

    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm">

      <div className="px-6 py-5 border-b">

        <h2 className="font-semibold text-xl">

          Recent Activity

        </h2>

      </div>

      <table className="w-full">

        <thead>

          <tr className="text-left text-sm text-gray-500">

            <th className="px-6 py-4">TIME</th>

            <th>NUMBER</th>

            <th>EVENT</th>

            <th>DETAILS</th>

          </tr>

        </thead>

        <tbody>

          {data.length === 0 ? (

            <tr>

              <td

                colSpan={4}

                className="py-10 text-center text-gray-500"

              >

                No Recent Activity

              </td>

            </tr>

          ) : (

            data.slice(0, 5).map((item, index) => (

              <tr

                key={index}

                className="border-t hover:bg-green-50 transition"

              >

                <td className="px-6 py-4">

                  {new Date(item.time).toLocaleTimeString([], {

                    hour: "2-digit",

                    minute: "2-digit",

                  })}

                </td>

                <td className="font-semibold">

                  {item.number}

                </td>

                <td>

                  {item.event}

                </td>

                <td className="text-gray-500 uppercase">

                  {item.details}

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

  );

}
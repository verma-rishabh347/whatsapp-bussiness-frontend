import React from 'react'
import ConversationSidebar from './ConversationSidebar'
import AdminConversationWindow from './AdminConversationWindow'

const AdminConverstation = () => {
  return (
    <div className='flex w-full '>

      <div >
        <ConversationSidebar/>

      </div>
        


          <div  className='flex-1'>

   <AdminConversationWindow/>

  </div>
        





    </div>
  )
}

export default AdminConverstation
import React, { useState } from 'react'
import ChatHeader from './ChatHeader'
import ChatMessage from './ChatMessage'
import ChatFooter from './ChatFooter'

const Chat = () => {

  const [showTemplateModal, setShowTemplateModal] = useState(false);

const [selectedTemplate, setSelectedTemplate] = useState(null);
  return (
     <>

    <ChatHeader />

    <ChatMessage />

    <ChatFooter

      windowExpired={true}

      onOpenTemplate={() => setShowTemplateModal(true)}

      selectedTemplate={selectedTemplate}

    />

    {showTemplateModal && (

      <TemplateModal

        onClose={() => setShowTemplateModal(false)}

        onSelect={(template) => {

          setSelectedTemplate(template);

          setShowTemplateModal(false);

        }}

      />

    )}

  </>
  )
}

export default Chat
import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Painel from './components/Painel'
import Reputacao from './components/Reputacao'
import Sobre from './components/Sobre'
import WalletConnectModal from './components/WalletConnectModal'
import Toast from './components/Toast'
import StakeModal from './components/StakeModal'
import TransferModal from './components/TransferModal'
import AddContactModal from './components/AddContactModal'
import { Contact } from './types'
import { useMockData } from './hooks/useMockData'

type Page = 'painel' | 'reputacao' | 'sobre'

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('painel')
  const [walletAddress, setWalletAddress] = useState<string>('')
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false)
  const [isStakeModalOpen, setIsStakeModalOpen] = useState(false)
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false)
  const [isAddContactModalOpen, setIsAddContactModalOpen] = useState(false)
  const [isEditContactModalOpen, setIsEditContactModalOpen] = useState(false)
  const [contactToEdit, setContactToEdit] = useState<Contact | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  
  const {
    balance,
    reputationScore,
    activities,
    contacts,
    updateBalance,
    addActivity,
    addContact,
    updateContact,
    deleteContact
  } = useMockData()

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleConnectWallet = (address: string) => {
    setWalletAddress(address)
    setIsWalletModalOpen(false)
    showToast('Carteira conectada com sucesso!')
  }

  const handleDisconnectWallet = () => {
    setWalletAddress('')
    showToast('Carteira desconectada')
  }

  const handleStake = (amount: number) => {
    updateBalance(balance - amount)
    addActivity({
      type: 'stake',
      description: `Apostou ${amount} RC`,
      amount: amount,
      timestamp: new Date().toISOString()
    })
    showToast(`${amount} RC apostados com sucesso!`)
  }

  const handleTransfer = (to: string, amount: number) => {
    updateBalance(balance - amount)
    addActivity({
      type: 'transfer',
      description: `Transferiu ${amount} RC para ${to}`,
      amount: amount,
      timestamp: new Date().toISOString()
    })
    showToast(`${amount} RC transferidos para ${to}`)
  }

  const handleAddContact = (contact: Omit<Contact, 'id'>) => {
    addContact(contact)
    setIsAddContactModalOpen(false)
    showToast('Contato adicionado com sucesso!')
  }

  const handleUpdateContact = (contact: Omit<Contact, 'id'>) => {
    if (contactToEdit) {
      updateContact({ ...contact, id: contactToEdit.id })
      setIsEditContactModalOpen(false)
      setContactToEdit(null)
      showToast('Contato atualizado com sucesso!')
    }
  }

  const handleDeleteContact = (contactId: string) => {
    if (confirm('Tem certeza que deseja excluir este contato?')) {
      deleteContact(contactId)
      showToast('Contato excluído com sucesso!')
    }
  }

  const handleEditContact = (contact: Contact) => {
    setContactToEdit(contact)
    setIsEditContactModalOpen(true)
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'painel':
        return (
          <Painel
            balance={balance}
            reputationScore={reputationScore}
            activities={activities}
            onStakeClick={() => setIsStakeModalOpen(true)}
            onTransferClick={() => setIsTransferModalOpen(true)}
          />
        )
      case 'reputacao':
        return (
          <Reputacao
            reputationScore={reputationScore}
            contacts={contacts}
            onAddContact={() => setIsAddContactModalOpen(true)}
            onEditContact={handleEditContact}
            onDeleteContact={handleDeleteContact}
          />
        )
      case 'sobre':
        return <Sobre />
      default:
        return <Painel
          balance={balance}
          reputationScore={reputationScore}
          activities={activities}
          onStakeClick={() => setIsStakeModalOpen(true)}
          onTransferClick={() => setIsTransferModalOpen(true)}
        />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        walletAddress={walletAddress}
        onConnectWallet={() => setIsWalletModalOpen(true)}
        onDisconnectWallet={handleDisconnectWallet}
      />
      
      <main className="container mx-auto px-4 py-8">
        {renderPage()}
      </main>

      {isWalletModalOpen && (
        <WalletConnectModal
          onClose={() => setIsWalletModalOpen(false)}
          onConnect={handleConnectWallet}
        />
      )}

      {isStakeModalOpen && (
        <StakeModal
          balance={balance}
          onClose={() => setIsStakeModalOpen(false)}
          onStake={handleStake}
        />
      )}

      {isTransferModalOpen && (
        <TransferModal
          balance={balance}
          contacts={contacts}
          onClose={() => setIsTransferModalOpen(false)}
          onTransfer={handleTransfer}
        />
      )}

      {isAddContactModalOpen && (
        <AddContactModal
          onClose={() => setIsAddContactModalOpen(false)}
          onSave={handleAddContact}
        />
      )}

      {isEditContactModalOpen && contactToEdit && (
        <AddContactModal
          contactToEdit={contactToEdit}
          onClose={() => {
            setIsEditContactModalOpen(false)
            setContactToEdit(null)
          }}
          onSave={handleUpdateContact}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}

export default App
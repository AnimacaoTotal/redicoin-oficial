import { useState, useEffect } from 'react'
import { Activity, Contact, ReputationData } from '../types'

export const useMockData = () => {
  const [balance, setBalance] = useState(1500)
  const [reputationScore, setReputationScore] = useState(784)
  const [activities, setActivities] = useState<Activity[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])

  useEffect(() => {
    const savedContacts = localStorage.getItem('redicoin-contacts')
    if (savedContacts) {
      setContacts(JSON.parse(savedContacts))
    }

    setActivities([
      {
        type: 'reputation',
        description: 'Avaliação 5 estrelas no Mercado Livre',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString()
      },
      {
        type: 'connection',
        description: 'Endosso de competência no LinkedIn',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      },
      {
        type: 'transfer',
        description: 'Transferência recebida de 100 RC',
        amount: 100,
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString()
      }
    ])
  }, [])

  const updateBalance = (newBalance: number) => {
    setBalance(newBalance)
  }

  const addActivity = (activity: Activity) => {
    setActivities(prev => [activity, ...prev.slice(0, 9)])
  }

  const addContact = (contact: Omit<Contact, 'id'>) => {
    const newContact: Contact = {
      ...contact,
      id: Math.random().toString(36).substr(2, 9)
    }
    const newContacts = [...contacts, newContact]
    setContacts(newContacts)
    localStorage.setItem('redicoin-contacts', JSON.stringify(newContacts))
  }

  const updateContact = (contact: Contact) => {
    const newContacts = contacts.map(c => c.id === contact.id ? contact : c)
    setContacts(newContacts)
    localStorage.setItem('redicoin-contacts', JSON.stringify(newContacts))
  }

  const deleteContact = (contactId: string) => {
    const newContacts = contacts.filter(c => c.id !== contactId)
    setContacts(newContacts)
    localStorage.setItem('redicoin-contacts', JSON.stringify(newContacts))
  }

  return {
    balance,
    reputationScore,
    activities,
    contacts,
    updateBalance,
    addActivity,
    addContact,
    updateContact,
    deleteContact
  }
}
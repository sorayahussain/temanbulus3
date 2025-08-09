import React, { createContext, useContext } from 'react'
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client'

const client = new ApolloClient({
  uri: 'https://api.thegraph.com/subgraphs/name/your-subgraph', // Replace with your subgraph URL
  cache: new InMemoryCache()
})

interface GraphContextType {
  client: ApolloClient<any>
}

const GraphContext = createContext<GraphContextType | undefined>(undefined)

export const useGraph = () => {
  const context = useContext(GraphContext)
  if (!context) {
    throw new Error('useGraph must be used within a GraphProvider')
  }
  return context
}

export const GraphProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ApolloProvider client={client}>
      <GraphContext.Provider value={{ client }}>
        {children}
      </GraphContext.Provider>
    </ApolloProvider>
  )
}

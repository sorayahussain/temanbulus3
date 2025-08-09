import { ethers } from 'ethers'

// Contract ABI (simplified for demo)
const ADOPTION_CONTRACT_ABI = [
  "function adoptPet(string memory petId) public payable",
  "function getPetInfo(string memory petId) public view returns (string memory, uint256, address)",
  "function feedPet(string memory petId) public payable",
  "event PetAdopted(address indexed adopter, string petId, uint256 amount)"
]

// Contract address on Sepolia testnet (replace with actual deployed address)
const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000"

export const getContract = (signer: ethers.Signer) => {
  return new ethers.Contract(CONTRACT_ADDRESS, ADOPTION_CONTRACT_ABI, signer)
}

export const adoptPet = async (signer: ethers.Signer, petId: string, amount: string) => {
  try {
    const contract = getContract(signer)
    const tx = await contract.adoptPet(petId, {
      value: ethers.parseEther(amount)
    })
    await tx.wait()
    return tx
  } catch (error) {
    console.error('Error adopting pet:', error)
    throw error
  }
}

export const feedPet = async (signer: ethers.Signer, petId: string, amount: string) => {
  try {
    const contract = getContract(signer)
    const tx = await contract.feedPet(petId, {
      value: ethers.parseEther(amount)
    })
    await tx.wait()
    return tx
  } catch (error) {
    console.error('Error feeding pet:', error)
    throw error
  }
}

export const getPetInfo = async (provider: ethers.Provider, petId: string) => {
  try {
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ADOPTION_CONTRACT_ABI, provider)
    const info = await contract.getPetInfo(petId)
    return info
  } catch (error) {
    console.error('Error getting pet info:', error)
    throw error
  }
}

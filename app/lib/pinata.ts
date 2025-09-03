// Pinata IPFS integration for storing remixed content
export async function uploadToPinata(file: File): Promise<string> {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('/api/pinata/upload', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to upload to Pinata');
    }

    const data = await response.json();
    return `https://gateway.pinata.cloud/ipfs/${data.IpfsHash}`;
  } catch (error) {
    console.error('Error uploading to Pinata:', error);
    throw error;
  }
}

export async function pinataUpload(content: Blob, metadata: any) {
  // If we're in a server environment and don't have a Pinata JWT, return a mock response
  if (typeof window === 'undefined' && !process.env.PINATA_JWT) {
    return {
      IpfsHash: 'mock_ipfs_hash_for_build_time',
      PinSize: 0,
      Timestamp: new Date().toISOString()
    };
  }

  const formData = new FormData();
  formData.append('file', content);
  formData.append('pinataMetadata', JSON.stringify(metadata));

  const response = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.PINATA_JWT || 'placeholder_jwt_for_build'}`,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to upload to Pinata');
  }

  return response.json();
}

import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Create form data for Pinata
    const pinataFormData = new FormData();
    pinataFormData.append('file', file);
    
    const metadata = {
      name: file.name,
      keyvalues: {
        uploadedAt: new Date().toISOString(),
        type: 'remix-content'
      }
    };
    
    pinataFormData.append('pinataMetadata', JSON.stringify(metadata));

    // Check if we have a Pinata JWT
    if (!process.env.PINATA_JWT) {
      console.warn('PINATA_JWT environment variable is missing. Using mock response.');
      // Return a mock response for development/testing
      const mockResult = {
        IpfsHash: `mock_ipfs_hash_${Date.now()}`,
        PinSize: 1000,
        Timestamp: new Date().toISOString()
      };
      return NextResponse.json(mockResult);
    }

    // Upload to Pinata
    const response = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.PINATA_JWT}`,
      },
      body: pinataFormData,
    });

    if (!response.ok) {
      throw new Error('Failed to upload to Pinata');
    }

    const result = await response.json();
    
    return NextResponse.json({
      IpfsHash: result.IpfsHash,
      PinSize: result.PinSize,
      Timestamp: result.Timestamp,
      url: `https://gateway.pinata.cloud/ipfs/${result.IpfsHash}`
    });

  } catch (error) {
    console.error('Pinata upload error:', error);
    return NextResponse.json(
      { error: 'Failed to upload file' },
      { status: 500 }
    );
  }
}

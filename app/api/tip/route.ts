import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { streamId, amount, message, signature } = await req.json();

    if (!streamId || !amount || !signature) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate the amount
    const tipAmount = parseFloat(amount);
    if (isNaN(tipAmount) || tipAmount <= 0) {
      return NextResponse.json(
        { error: 'Invalid tip amount' },
        { status: 400 }
      );
    }

    // Here you would:
    // 1. Verify the signature
    // 2. Process the x402 payment
    // 3. Record the tip in your database
    // 4. Emit events for real-time updates

    // For now, return success with transaction details
    return NextResponse.json({
      success: true,
      transactionHash: signature,
      streamId,
      amount: tipAmount,
      message,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Tip processing error:', error);
    return NextResponse.json(
      { error: 'Failed to process tip' },
      { status: 500 }
    );
  }
}

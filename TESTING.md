# Testing Guide for X402 Payment Flow

## Prerequisites

1. **Wallet Setup**
   - Coinbase Wallet or Smart Wallet configured
   - Connected to Base network
   - Some USDC balance for testing

2. **Environment Variables**
   ```bash
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
   ```

## Test Scenarios

### 1. Wallet Connection Tests

#### Test 1.1: Connect Wallet
- [ ] Click "Connect Wallet" button
- [ ] Wallet popup appears
- [ ] Successfully connect wallet
- [ ] Wallet address displays in header
- [ ] Avatar and name load correctly

#### Test 1.2: Disconnect Wallet
- [ ] Click on wallet dropdown
- [ ] Click "Disconnect"
- [ ] Wallet disconnects successfully
- [ ] Button reverts to "Connect Wallet"

### 2. USDC Balance Tests

#### Test 2.1: Check Balance Display
- [ ] Connect wallet with USDC
- [ ] USDC balance shows in wallet dropdown
- [ ] Balance is correctly formatted

#### Test 2.2: Insufficient Balance
- [ ] Try to tip more than balance
- [ ] Error message: "Insufficient USDC balance"
- [ ] Transaction does not proceed

### 3. Tip Flow Tests

#### Test 3.1: Quick Amount Tip
- [ ] Click on a stream card
- [ ] Tip modal opens
- [ ] Select quick amount (e.g., 100)
- [ ] Summary shows correct amounts
- [ ] Click "Send Tip"
- [ ] Transaction processes
- [ ] Success message appears
- [ ] Transaction link works

#### Test 3.2: Custom Amount Tip
- [ ] Open tip modal
- [ ] Enter custom amount
- [ ] Summary updates correctly
- [ ] Send tip successfully

#### Test 3.3: Tip with Message
- [ ] Enter tip amount
- [ ] Add message
- [ ] Send tip
- [ ] Message recorded via API

#### Test 3.4: Platform Fee Calculation
- [ ] Select amount: 1000
- [ ] Platform fee shows: 20 (2%)
- [ ] Total shows: 1020

### 4. Transaction Confirmation Tests

#### Test 4.1: Transaction Success
- [ ] Send tip
- [ ] Wait for confirmation
- [ ] Success message displays
- [ ] Transaction hash shown
- [ ] BaseScan link works

#### Test 4.2: Transaction Pending
- [ ] Send tip
- [ ] Loading spinner shows
- [ ] Button disabled during processing
- [ ] Cannot send duplicate transactions

#### Test 4.3: View on BaseScan
- [ ] Click transaction link
- [ ] Opens BaseScan in new tab
- [ ] Shows correct transaction
- [ ] Transaction status visible

### 5. Error Handling Tests

#### Test 5.1: No Wallet Connected
- [ ] Try to tip without wallet
- [ ] Button shows "Connect Wallet to Tip"
- [ ] Button is disabled
- [ ] No error thrown

#### Test 5.2: User Rejects Transaction
- [ ] Start tip process
- [ ] Reject in wallet
- [ ] Error message displays
- [ ] Can retry transaction
- [ ] Button re-enables

#### Test 5.3: Network Error
- [ ] Disconnect internet
- [ ] Try to send tip
- [ ] Error message shows
- [ ] User can retry when online

#### Test 5.4: Invalid Amount
- [ ] Enter 0 as amount
- [ ] Button disabled
- [ ] Cannot proceed

#### Test 5.5: Invalid Recipient
- [ ] (Backend validation)
- [ ] Invalid address handled gracefully

### 6. UI/UX Tests

#### Test 6.1: Modal Behavior
- [ ] Click stream card
- [ ] Modal opens with animation
- [ ] Background darkens
- [ ] Click outside modal
- [ ] Modal closes
- [ ] Click X button
- [ ] Modal closes

#### Test 6.2: Amount Selection
- [ ] Click quick amount
- [ ] Button highlights
- [ ] Custom input clears
- [ ] Enter custom amount
- [ ] Quick amount deselects

#### Test 6.3: Responsive Design
- [ ] Test on mobile viewport
- [ ] Modal slides from bottom
- [ ] All buttons accessible
- [ ] Text readable

### 7. Integration Tests

#### Test 7.1: API Integration
- [ ] Send tip
- [ ] Check API logs
- [ ] Metadata recorded
- [ ] Response successful

#### Test 7.2: Real-time Updates
- [ ] Send tip
- [ ] Check if tip count updates
- [ ] Verify creator dashboard

### 8. Security Tests

#### Test 8.1: Amount Validation
- [ ] Try negative amount
- [ ] Try decimal > 6 places
- [ ] Try very large amount
- [ ] All handled correctly

#### Test 8.2: Address Validation
- [ ] Check recipient address
- [ ] Verify USDC contract address
- [ ] No hardcoded private keys

## Performance Tests

### Test 9.1: Transaction Speed
- [ ] Measure time from submit to confirmation
- [ ] Should be < 5 seconds on Base
- [ ] UI responsive during process

### Test 9.2: Error Recovery
- [ ] Network fails mid-transaction
- [ ] App recovers gracefully
- [ ] No stuck states

## Checklist Summary

**Critical Path (Must Pass)**
- [ ] Wallet connects successfully
- [ ] USDC balance checks work
- [ ] Tips send successfully
- [ ] Transactions confirm on chain
- [ ] Errors display properly
- [ ] Modal UX is smooth

**Nice to Have**
- [ ] Real-time tip updates
- [ ] Creator earnings tracking
- [ ] Tip history

## Test Results

### Test Run 1: [Date]
- Tester: 
- Environment: 
- Results:

### Test Run 2: [Date]
- Tester:
- Environment:
- Results:

## Known Issues

1. MetaMask SDK warning (non-blocking)
   - Shows in build output
   - Doesn't affect functionality
   - Only using Coinbase Wallet

## Bug Report Template

```markdown
**Title**: [Brief description]
**Severity**: [Critical/High/Medium/Low]
**Steps to Reproduce**:
1. 
2. 
3. 

**Expected**: 
**Actual**: 
**Screenshots**: 
**Environment**: 
```

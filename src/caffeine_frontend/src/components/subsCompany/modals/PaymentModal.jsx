import React, { useEffect, useState } from 'react'
import { RxCross1 } from 'react-icons/rx'
import './paymentModal.css'
import toast from 'react-hot-toast'
import axios from 'axios'
import {clusterApiUrl, Connection, LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction} from '@solana/web3.js'
import { useSelector } from 'react-redux'
import { formatTokenMetaData } from '../../../utils/utils'
import { Principal } from '@dfinity/principal'
import { canisterId } from '../../../../../declarations/caffeine_backend'

const PaymentModal = ({openModal,price,option,upgradeSub,setLoading}) => {
    const [rates,setRates]=useState({
            bitcoin:{usd:118055},
            ethereum:{usd:3801.4},
            icp:{usd:6.11},
            solana:{usd:191.04}
        })
    const [solProvider,setSolProvider]=useState(null)
    const [solPubkey,setSolPubkey]=useState(null)
    const solReceiver="CXRWfQDwVxfSiKnnDqG9kASHpMXn2UPj3X72qgaZN9CV"
    const ledger=useSelector(state=>state.ledger.value)
    const auth=useSelector(state=>state.auth.value)
    

        const getProvider = () => {
            if ('phantom' in window) {
              const provider = window.phantom?.solana;
          
              if (provider?.isPhantom) {
                return provider;
              }else{
                window.open('https://phantom.app/', '_blank');

              }
            }
          
            window.open('https://phantom.app/', '_blank');
          };

    async function connectSol(){
        const provider = getProvider(); 
        if(provider==null){
            toast.error("Please add phantom wallet as extension first")
            return
        }
        setSolProvider(provider)
            try {
                const resp = await provider.request({ method: "connect" });
                setSolPubkey(resp.publicKey)
                console.log(resp.publicKey.toString());
            } catch (err) {
                toast.error(err?.error)
            }
    }

    async function payWithSolana() {
        try {
            const connection = new Connection(
                clusterApiUrl('devnet')
              )

            const transaction=new Transaction().add(SystemProgram.transfer({
                fromPubkey:solPubkey,
                toPubkey:new PublicKey(solReceiver),
                lamports:LAMPORTS_PER_SOL*parseFloat(price/rates.solana.usd).toFixed(8),
                
            },))
            const { blockhash } = await connection.getLatestBlockhash();
            transaction.recentBlockhash = blockhash
    
            transaction.feePayer = solPubkey
            let signedTransaction = await solProvider.signTransaction(transaction)
            let signature = await connection.sendRawTransaction(
                signedTransaction.serialize()
            )
            await connection.confirmTransaction(signature,'confirmed')
            console.log(signature,{Solana:{tx_id:signature}})
            // toast.success("Payment Successful")
            openModal(false)
            upgradeSub({Solana:{tx_id:signature}})
        } catch (error) {
            console.log(error)
            toast.error("Some error occured in transaction")
        }
    }

    async function getBalance(ledger){
        
          let balance=await ledger?.icrc1_balance_of({ 
            owner: Principal.fromText(auth?.principal) , 
            subaccount:[]
          })
          let metadataRes=await ledger?.icrc1_metadata()
          let metadata=formatTokenMetaData(metadataRes)
          console.log("principal : ",auth?.principal,balance)
          return parseInt(balance)
      }

    async function icrc_approve(option){
        try {
            setLoading(true)
            console.log(option)
            let currentLedger={}
            let method={}
            let amount=price
            if(option=="icp"){
                method={ICP:null}
                currentLedger=ledger.icp_ledger
                amount=parseFloat(parseFloat(price/rates.icp.usd).toFixed(8))
            }else if(option=="ckbtc"){
                method={CKBTC:null}
                currentLedger=ledger.btc_ledger
                amount=parseFloat(parseFloat(price/rates.bitcoin.usd).toFixed(8))
            }else if(option=="ckusdc"){
                method={CKUSDC:null}
                currentLedger=ledger.usdc_ledger
                amount=price
            }else{
                setLoading(false)
                toast.error("Invalid payment option")
                return
            }
            let metadataRes=await currentLedger.icrc1_metadata()
            let metadata=formatTokenMetaData(metadataRes)
            console.log(metadata)
            let amnt=parseInt(Number(amount) * Math.pow(10, parseInt(metadata?.["icrc1:decimals"])))
            let balance=await getBalance(currentLedger)
            console.log("balance comparison : ",amnt,balance,metadata?.["icrc1:fee"])
            if((amnt+parseInt(metadata?.["icrc1:fee"]))>balance){
                setLoading(false)
                toast.error("Insufficient balance")
                return
            }
            let transaction = {
                spender : { 
                owner: Principal.fromText(canisterId) ,
                subaccount: [] 
                },
                fee : [metadata?.["icrc1:fee"]],
                memo : [],
                from_subaccount : [],
                created_at_time : [],
                amount : amnt+parseInt(metadata?.["icrc1:fee"]),
                expected_allowance:[],
                expires_at:[]
            };
            let approveRes=await currentLedger?.icrc2_approve(transaction)
            console.log(approveRes)
            if(approveRes?.Ok!=undefined && approveRes!=null){
                openModal(false)
                upgradeSub(method)
            }else{
                toast.error("Some error occured while approving the transaction")
                setLoading(false)
            }
            
        } catch (error) {
            setLoading(false)
            toast.error("Trasaction failed")
            console.log(error)
        }

    }

    async function fetchPrice() {
        try {
            let res=await axios.get('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,internet-computer&vs_currencies=usd')
            console.log(res?.data)
            setRates({
                ...res?.data,icp:res?.data?.["internet-computer"]
            })
        } catch (error) {
            toast.error("Network Error, try again")
            console.log(error)
        }
    }

    useEffect(()=>{
        fetchPrice()
    },[])

  return (
    <div className='cpc-main'>
        <p className="cpcm-title">
            Complete Payment
        </p>
        <RxCross1 className='cpcm-cross' onClick={()=>openModal(false)}/>
            {
                option=="icp"?
                <div className="cpcm-icp">
                    <p className="cpcm-icp-title">
                        Continue with ICP
                    </p>
                    <p className="cpcm-icp-usd">
                        Price in USD : ${price}
                    </p>
                    <p className="cpcm-icp-price">
                        Price in ICP : {parseFloat(price/rates.icp.usd).toFixed(8)} ICP
                    </p>
                    <button className='cpcm-pay-btn' onClick={()=>{
                        // toast.error("Insufficient icp balance")
                        // openModal(false)
                        icrc_approve(option)
                    }}>
                        Pay
                    </button>
                </div>
                :
                option=="ckbtc"?
                <div className="cpcm-icp">
                    <p className="cpcm-icp-title">
                        Continue with ckBTC
                    </p>
                    <p className="cpcm-icp-usd">
                        Price in USD : ${price}
                    </p>
                    <p className="cpcm-icp-price">
                        Price in ckBTC : {parseFloat(price/rates.bitcoin.usd).toFixed(8)} 
                    </p>
                    <button className='cpcm-pay-btn' onClick={()=>{
                        icrc_approve(option)

                        // openModal(false)
                        // upgradeSub()
                    }}>
                        Pay
                    </button>
                </div>
                :
                option=="ckusdc"?
                <div className="cpcm-icp">
                    <p className="cpcm-icp-title">
                        Continue with ckUSDC
                    </p>
                    <p className="cpcm-icp-usd">
                        Price in USD : ${price}
                    </p>
                    <p className="cpcm-icp-price">
                        Price in ckUSDC : ${price}
                    </p>
                    <button className='cpcm-pay-btn' onClick={()=>{
                        icrc_approve(option)
                    }}>
                        Pay
                    </button>
                </div>
                :
                option=="sol"?
                <div className="cpcm-icp">
                    <p className="cpcm-icp-title">
                        Continue with Phantom Wallet
                    </p>
                    <p className="cpcm-icp-usd">
                        Price in USD : ${price}
                    </p>
                    <p className="cpcm-icp-price">
                        Price in solana : {parseFloat(price/rates.solana.usd).toFixed(8)} SOL
                    </p>
                    {
                        solPubkey==null || solPubkey==undefined?
                        <button className='cpcm-pay-btn' onClick={connectSol}>
                            Connect wallet
                        </button>
                        :
                        <button className='cpcm-pay-btn' onClick={payWithSolana}>
                            Pay
                        </button>

                    }
                    
                </div>
                :
                    <></>
            }
            {/* <button className="cpcm-pay-btn w-[80%]" onClick={()=>{
                openModal(false)
                upgradeSub()
            }}>
                Continue without payment (for testing)
            </button> */}
    </div>
  )
}

export default PaymentModal
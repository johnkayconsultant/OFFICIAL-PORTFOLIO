import React, { useState } from 'react'
import { Mail,Phone,MapPinned,SendHorizontal } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';


const contactInfo=[
    {icon:Mail, label:"Email",value:"johnkay@gmail.com"},
    {icon:Phone, label:"Phone Number",value:"09058500368"},
    {icon:MapPinned, label:"location",value:"suite 15, Powa shopping complex Ifo Ogun-State"},
];



const Contact = () => {
    const [isFormData, setIsFormData]=useState({
    FullName:"",
    PhoneNumber:"",
    Message:"",
});

  return (
    <section id="Contact" className="bg-amber-300 py-15">
        <div className="px-5 md:px-10 lg:px-20 ">
            <h1 className="font-extrabold text-xl md:text-2xl  text-center">CONTACT US</h1>
                <div className='flex flex-col md:flex-row gap-10 py-10'>
                    {/* box 1 */}
                    <div className='w-full md:w-1/2'>
                    <p className='font-extrabold text-xl md:text-3xl lg:text-5xl'>Let's Build Something Amazing Together</p>

                    <p className="mt-5 text-xl text-blue-600 font-extrabold">Have a project in mind? Let's discuss how we can bring your ideas to life</p> 

                                {/* LIST OF CONTACT                  */}
                            <div className="flex flex-col gap-5">

                            {contactInfo.map((items,index)=>(
                                <div key={index} className='flex items-center mt-10 gap-4'>
                                    <items.icon className="w-9 h-12"/>
                                <div>
                                  <p className='font-extrabold'>{items.label}</p>  
                                  <p>{items.value}</p>  
                                </div>
                                </div>
                                
                            ))}                          
                                
                            </div>
                    </div>

                    {/* FORM DETAILS */}
                    <div className="w-full md:w-1/2">
                            <div className='h-150 bg-blue-50 rounded-2xl  px-5 md:px-10 lg:px-20'>
                                <h1 className="text-xl py-12 font-bold text-center">Send a Message</h1>                                        
                                    <form>
                                            {/* FULLNAME */}
                        
                                            <div className="mt-5">
                                            <label htmlFor='FullName' className="mb-5 font-extrabold">
                                                FullName:
                                            </label>
                                            <Input 
                                                type="text"
                                                name="FullName"
                                                placeholder='Frank Joe Joy'
                                                required
                                            className=''/>
                                            </div>

                                         {/* Phone number */}
                                        <div className="mt-5">
                                            <label htmlFor='PhoneNumber' className="mb-3 font-extrabold">
                                            PhoneNumber:
                                            </label>
                                            <Input
                                                type="tel"
                                                name="PhoneNumber"
                                                placeholder='+2349058500368'
                                                required/>
                                        </div>

                                         {/* FULLNAME */}
                                        <div className="mt-5 ">
                                            <label htmlFor="Message" className="block mb-3 font-extrabold">
                                            Message:
                                            </label>
                                            <textarea 
                                            name="message"
                                            placeholder='Tell us what u want'
                                            className='w-full rounded-2xl p-4 border-blue-500'
                                            rows={5} cols={10}/>
                                        </div>

                                       <div className='mt-5'>
                                         <Button 
                                            type="submit"
                                         variant="ghost"
                                         className="w-full bg-blue-700 text-white font-bold">
                                           <SendHorizontal/>
                                           <p>SEND</p>
                                        </Button>
                                       </div>

                                    </form>
                            </div>
                       
                    </div>

                </div>
        </div>

    </section>
  )
}

export default Contact
import  { useState } from 'react'
import { Mail,Phone,MapPinned,SendHorizontal } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import {toast} from "sonner";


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
const [errors, setErrors]=useState({
    FullName:"",
     PhoneNumber:"",
    Message:"",
});

const  validateForm=()=>{
    const newErrors={
        FullName:"",
     PhoneNumber:"",
    Message:"",
    }
            /*FULLNAME VALIDATION*/
            const FullNameRegex = /^[A-Za-z\s]+$/;
            if(!isFormData.FullName.trim()){
                newErrors.FullName="FullName is required";
            }
            else if(isFormData.FullName.trim().length < 3){
                newErrors.FullName="FullName must required 3 characters"
            }
            /*checks whether the name matches that pattern. It returns true if it matches and false otherwise.*/
            else if(!FullNameRegex.test(isFormData.FullName.trim())) {
                newErrors.FullName = "Full name can only contain letters";
            }

                    /*PHONE NUMBER VALIDATION */
                  const PhoneNumberRegex = /^(?:(?:\+234|234)|0)?[789][01]\d{8}$/;
                    if(!isFormData.PhoneNumber){
                        newErrors.PhoneNumber="PhoneNumber is Required";
                    }
                    else if(!PhoneNumberRegex.test(isFormData.PhoneNumber.trim())){
                        newErrors.PhoneNumber="Enter A valid Phone number"
                    }

                    /*MESSAGE VALIDATION */
                    if(!isFormData.Message){
                        newErrors.Message="Message is required"
                    }

                    else if (isFormData.Message.trim().length < 10){
                        newErrors.Message = "Message must be at least 10 characters";
                    }
                    
                    setErrors(newErrors);
                     /*If there are no errors, return true*/
                return Object.values(newErrors).every((error) => error === "");
        };

                            const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
                    e.preventDefault();
                        const isValid= validateForm();
                        if(!isValid){
                            toast.error("Please correct the errors in the form.");
                            return;
                        }

                        if(isValid){
                            toast.success("Your message has been submitted successfully!")
                        }
                   
                    };



                                const handleInputChange = (
                                e: React.ChangeEvent<
                                    HTMLInputElement | HTMLTextAreaElement
                                >
                                ) => {
                                const { name, value } = e.target;

                                setIsFormData((prev) => ({
                                    ...prev,
                                    [name]: value,
                                }));
                                };


  return (
    <section id="contact" className="bg-amber-300 py-20">
        <div className="px-5 md:px-10 lg:px-20 py-16">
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
                            <div className='h-170 bg-blue-50 rounded-2xl  px-5 md:px-10 lg:px-20'>
                                <h1 className="text-xl py-12 font-bold text-center">Send a Message</h1>                                        
                                    <form onSubmit={handleSubmit}>
                                            {/* FULLNAME */}
                        
                                            <div className="mt-5">
                                            <label htmlFor='FullName' className="mb-5 font-extrabold">
                                                FullName:
                                            </label>
                                            <Input 
                                                id="FullName"
                                                type="text"
                                                name="FullName"
                                                placeholder='Frank Joe Joy'                                         
                                                className=''
                                                value={isFormData.FullName}
                                                onChange={handleInputChange}
                                                 required/>

                                                  {errors.FullName && (
                                            <p className="text-red-500 text-sm mt-2">
                                            {errors.FullName}
                                            </p>)}
                                            </div>

                                         {/* Phone number */}
                                        <div className="mt-5">
                                            <label htmlFor='PhoneNumber' className="mb-3 font-extrabold">
                                            PhoneNumber:
                                            </label>
                                            <Input
                                                id="PhoneNumber"
                                                type="tel"
                                                name="PhoneNumber"
                                                placeholder='+2349058500368'
                                                    value={isFormData.PhoneNumber}
                                            onChange={handleInputChange}
                                                 required/>
                                              {errors.PhoneNumber && (
                                            <p className="text-red-500 text-sm mt-2">
                                            {errors.PhoneNumber}
                                            </p>)}
                                        </div>

                                         {/* FULLNAME */}
                                        <div className="mt-5 ">
                                            <label htmlFor="Message" className="block mb-3 font-extrabold">
                                            Message:
                                            </label>
                                            <textarea 
                                            id="Message"
                                            name="Message"
                                            placeholder='Tell us what u want'
                                            value={isFormData.Message}
                                            onChange={handleInputChange}
                                            className='w-full rounded-2xl p-4 border-blue-500'
                                            rows={5} cols={10}
                                             required/>
                                              {errors.Message && (
                                            <p className="text-red-500 text-sm mt-2">
                                            {errors.Message}
                                            </p>)}
                                        </div>

                                       <div className='mt-8'>
                                         <Button 
                                            type="submit"
                                        //  variant="ghost"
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
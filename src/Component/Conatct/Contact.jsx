import React from 'react'
import '../Conatct/Contact.css'
import message_icon from '../../assets/Images/msg-icon.png'
import mail_icon from '../../assets/Images/mail-icon.png'
import phone_icon from '../../assets/Images/phone-icon.png'
import location_icon from '../../assets/Images/location-icon.png'
import white_arrow from '../../assets/Images/white-arrow.png'
import { TextField } from '@mui/material'


const Contact = () => {

    const [result, setResult] = React.useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "242cfd30-e2ba-4edf-8a27-49505bb53080");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("E-mail send Successfully!");
            event.target.reset();
        }
        if (data.success) {
            alert("E-mail send Successfully!");
        }
        else {
            console.log("Error", data);
            setResult(data.message);
        }
    };


    return (
        <div className='contact'>
            <div className="contact-col">
                <h3>Send a message <img src={message_icon} alt="" /> </h3>
                <p>Feel free to touch out through contact form or find our contact infromation
                    below. Your feedback, questions, and suggestion are important to us as we strive
                    provide exceptional service to out university community.
                </p>
                <ul>
                    <li> <img src={mail_icon} alt="" /> Contact@Edusity.com</li>
                    <li> <img src={phone_icon} alt="" /> +91 994433029489</li>
                    <li> <img src={location_icon} alt="" /> 345 Edusity Ave, Chennai <br />MA 02139, Tamil Nadu. </li>
                </ul>
            </div>
            <div className="contact-col">
                <form onSubmit={onSubmit}>
                    {/* <label >Your Name</label>
                    <input type="text" name='name' placeholder='Enter your name' required />  */}
                    <TextField id="outlined-basic" className='name' label="Enter your name" variant='outlined'></TextField>
                    <br />
                    <br />
                    {/* <label>Phone Number</label>
                    <input type="number" name='phone' placeholder='Enter your mobile number' required /> */}
                    <TextField id="outlined-basic" className='phone' label="Enter your Mobile number" variant='outlined'></TextField> <br />
                    <br />
                    {/* <label >Write your message here</label>
                    <textarea name="message" rows={6} placeholder='Enter your message' required></textarea> */}
                    <TextField id="outlined-basic" className='text' label="Enter your command" variant='outlined' multiline /> <br />
                    <button type='submit' className='btn dark-btn'>Submit now <img src={white_arrow} alt="" /> </button>
                </form>
                <span>{result}</span>
            </div>
        </div>
    )
}

export default Contact
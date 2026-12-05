import {useLocation, useNavigate} from 'react-router-dom'
import {useState, useEffect} from 'react'
import apiClient from '../services/apiClient';
import { useFormik } from 'formik';

const validate = values => {
  const errors = {};

  if (!values.summary) {
    errors.summary = 'Summary expectation field is required';
  }

  if (!values.phoneNumber) {
    errors.phoneNumber = 'Phone Number field is required';
  } else if (!/^\+?[1-9]\d{1,14}$/.test(values.phoneNumber)) { // Ensure phoneNumber matches E.164 format
    errors.phoneNumber = 'Invalid phone number';
  }


  if (!values.address) {
    errors.address = 'Address field is required';
  }

  if (!values.education) {
    errors.education = 'Education field is required';
  }

  // if (moreSkills?.length < 1) {
  //   errors.searchTerm = 'Add atleast 1 skills';
  // }

  return errors;
};


function UpdateProfile(props) {

	const navigate = useNavigate()
	const location = useLocation();

	useEffect(() => {
		setPhoneNumber(location.state.user.phone_number)
		setSummary(location.state.user.summary)
		setAddress(location.state.user.address)
		setMoreSkills(location.state.user.skills)
		setEducation(location.state.user.education)
		console.log(location.state.user)
		if(!document.querySelector('.bj-close')?.classList.contains('d-none')) {
          props.closeMenu()
      	}

	}, [])
		
    const [profile, setProfile] = useState({})
    const [address, setAddress] = useState();

    const [education, setEducation] = useState();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [summary, setSummary] = useState();
    const [skills, setSkills] = useState();


      var entries = [
        "php",
        "laravel",
        "vuejs",
        "javascript",
        "reactjs",
        "nodejs",
        "html",
        "css",
        "c++",
        "java",
        "python",
        "django",
        "mysql",
        "database",
        "docker",
        "wordpress",
        "git",
        "versioncontrol",
        "webpack",
        "bootstrap",
        "npm"
      ];

  const [searchTerm, setSearchTerm] = useState('');
  const [moreSkills, setMoreSkills] = useState([]);

  const formik = useFormik({
        initialValues: {
      	  address: location.state.user.address,
          phoneNumber: location.state.user.phone_number,
          summary: location.state.user.summary,
          education: location.state.user.education
        },

        validate,

        onSubmit: values => {

          apiClient.put('http://127.0.0.1:8000/api/save-profile/', {
            address: formik.values.address,
            phoneNumber: formik.values.phoneNumber,
            summary: formik.values.summary,
            skills: moreSkills,
            education: formik.values.education
        })
        .then((response) => {
            navigate('/user-profile', {state: {update: true}})
        })


        },
      });

  function saveProfile() {
        apiClient.put('http://127.0.0.1:8000/api/save-profile/', {
            address: address,
            phoneNumber: phoneNumber,
            summary, summary,
            skills: moreSkills,
            education: education
        })
        .then((response) => {
            // navigate('/home')
        })
    }


  // Function to filter entries based on search term
  const filterEntries = () => {

    return entries.filter(entry =>
      entry.toLowerCase().includes(formik.values.searchTerm.toLowerCase())
    );
  };

   const handleNavigation = ()=> {
        navigate('/user-profile')
    }

    const handleAddSkills = (value) => {
        if(!moreSkills.includes(value)) {
            setMoreSkills(prev => ([
                ...prev,
                value
            ]));
            setSearchTerm('')
            formik.setFieldValue('searchTerm', '')
        }
        
    };
	return (
			<div className="my-4">
				<div className="bj-back-mb d-flex gap-2 align-items-center bj-cursor-pointer">
		            <span onClick={handleNavigation}>
		                <svg style={{color: '#4f4a47'}} xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-arrow-left-circle-fill" viewBox="0 0 16 16">
						  <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0m3.5 7.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z"/>
						</svg>
		            </span>
		            <strong>Go back</strong>
	            </div>

	            <div className="row justify-content-center">
	                <div>
	                	<form className="bj-card-w m-auto" onSubmit={formik.handleSubmit}>
	                		<h3 className="text-two">Update Profile</h3>
	                    	<div className="bj-border bj-border-radius bg-one p-4">
		                        <div>
		                            <div className="form-group mb-3">
		                                <label htmlFor="exampleFormControlTextarea1" className="col-form-label bj-text-bold">Summary</label>
		                                <div>
		                                    <textarea id="exampleFormControlTextarea1" name="summary" rows="3" className="bj-input bg-one" onBlur={formik.handleBlur} onChange={formik.handleChange} defaultValue={formik.values.summary}></textarea>
		                                	{formik.touched.summary && formik.errors.summary ? (
			                                	<>
				                              <div className="text-danger">{formik.errors.summary}</div>
				                              </>
				                            ) : null}
		                                </div>

		                            </div>

		                            <div className="mb-3">
		                                <strong><label htmlFor="email" className="col-md-4 col-form-label">Phone Number</label></strong>
		                                <div>
		                                    <input
		                                        type="tel"
		                                        name="phoneNumber"
		                                        placeholder="Phone Number"
		                                        value={formik.values.phoneNumber}
		                                        onChange={formik.handleChange}
		                                        onBlur={formik.handleBlur}
		                                        required
		                                        className="bj-input bg-one"
		                                    />
		                                    {formik.touched.phoneNumber && formik.errors.phoneNumber ? (
				                              <div className="text-danger">{formik.errors.phoneNumber}</div>
				                            ) : null}
		                                </div>
		                            </div>

		                            <div className="mb-3">
		                                <strong><label htmlFor="email" className="col-form-label">Address</label></strong>
		                                <div>
		                                    <input
		                                        type="text"
		                                        name="address"
		                                        placeholder="Address"
		                                        value={formik.values.address}
		                                        onChange={formik.handleChange}
		                                        onBlur={formik.handleBlur}
		                                        required
		                                        className="bj-input bg-one"
		                                    />
		                                    {formik.touched.address && formik.errors.address ? (
				                              <div className="text-danger">{formik.errors.address}</div>
				                            ) : null}
		                                </div>
		                                
		                            </div>

		                            <div className="mb-3">
		                                <strong><label htmlFor="email" className="col-form-label">Education</label></strong>
		                                <div>
		                                    <input
		                                        type="text"
		                                        name="education"
		                                        placeholder="Education"
		                                        value={formik.values.education}
		                                        onChange={formik.handleChange}
		                                        onBlur={formik.handleBlur}
		                                        required
		                                        className="bj-input bg-one"
		                                    />
		                                    {formik.touched.education && formik.errors.education ? (
				                              <div className="text-danger">{formik.errors.education}</div>
				                            ) : null}
		                                </div>
		                            </div>

		                            <div className="form-group mb-3">
		                                <div htmlFor="choose-skills" className="col-form-label bj-text-bold" >Choose Skills</div>
		                                <div>
		                                    <div>
		                                        <input
		                                          type="text"
		                                          className="bj-input bg-one"
		                                          name="searchTerm"
		                                          placeholder="Search..."
		                                          value={formik.values.searchTerm}
		                                          onChange={formik.handleChange}
		                                          onBlur={formik.handleBlur}
		                                        />

		                                        {formik.touched.searchTerm && formik.errors.searchTerm ? (
					                              <div className="text-danger">{formik.errors.searchTerm}</div>
					                            ) : null}

		                                    </div>

		                                    
		                                    {
		                                        formik.values.searchTerm ?

		                                                <div className="border rounded bg-one p-2">
		                                                    {filterEntries().map((entry, index) => (
		                                                        <div key={entry}>

		                                                            <div onClick={()=> {handleAddSkills(entry)}} className="jb-skill">{entry}</div>
		                                                        </div>
		                                                    ))}
		                                              </div>
		                                        : ''
		                                    }
		                                    
		                                </div>
		                            </div>


		                            <div className="form-group mb-3">
		                                <div htmlFor="skills" className="col-form-label bj-text-bold" >Selected Skills</div>
		                                {
		                                	!moreSkills ?
		                                	<p>Please choose from above list</p>
		                                	: ''
		                                	
		                                }

		                                <div className="d-flex align-items-center gap-2">
		                                    {
		                                        moreSkills?.map((skill) => (

		                                            <div key={skill} className="badge bg-three">{skill}</div>
		                                        ))
		                                    }
		                                </div>
		                            </div>
		                        </div>  
		                    </div>

		                    <div className="text-end mt-2">
                                <button className="btn text-prime bj-btn-prime" type="submit">Save</button>
                            </div>
	                    </form>
	                </div>
	            </div>
	        </div>
	)
}

export default UpdateProfile
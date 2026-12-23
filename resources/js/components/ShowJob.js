import {Link, useLocation} from "react-router-dom";

import {useState, useEffect, useContext} from 'react'
import SingleJob from './SingleJob'
import SearchFilters, { DEFAULT_FILTERS } from './SearchFilters'
import apiClient from '../services/apiClient';
import MessageContext from '../contexts/MessageContext';
import Pusher from 'pusher-js';
// import {Pusher} from 'https://js.pusher.com/8.0.1/pusher.min.js'



function ShowJob(props) {
    const location = useLocation();
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [userName, setUserName] = useState("")
    const [receivedMessages, setReceivedMessages] = useState([])
    const [recepient, setRecepient] = useState(null)
    const [userId, setUserId] = useState(-1)
    const [showMessage, setShowMessage] = useState(false)

    const [isMsgReceived, setIsMsgRecevied] = useState(false)
    const [senderName, setSenderName] = useState('')
    const [candidates, setCandidates] = useState([
    {
      name: 'Default',
      id: -1
    }
    ])

    const [pagination, setPagination] = useState({
        total: 0,
        perPage: 10,
        from: null,
        to: null,
    });

    const [jobs, setJobs] = useState([]);
    const [role, setRole] = useState(0);

    const [job, setJob] = useState(null);
    const [addJob, setAddJob] = useState(false)
    const [jobTitleInput, setJobTitleInput] = useState('')
    const [jobTypeInput, setJobTypeInput] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [lastPage, setLastPage] = useState(1);
    const [company, setCompany] = useState();
    const [users, setUsers] = useState([])
    const [companyId, setCompanyId] = useState(-1)

    // Advanced search (SearchFilters component). `filters` updates on every keystroke,
    // `debouncedFilters` 400 ms later – only the latter triggers an API request.
    const [filters, setFilters] = useState(DEFAULT_FILTERS)
    const [debouncedFilters, setDebouncedFilters] = useState(DEFAULT_FILTERS)

    const [selectedUser, setSelectedUser] = useState(1);
    const [authenticatedUser, setAuthenticatedUser] = useState(-1)
    const [message, setMessage] = useState('')
    const [companies, setCompanies] = useState([])
    const [submissions, setSubmissions] = useState([])
    const [categories, setCategories] = useState([])

    const msgContext = useContext(MessageContext)

    let messages = [];


      const value = `; ${document.cookie}`
      const parts = value.split(`; XSRF-TOKEN=`)
      const xsrfToken = parts.pop().split(';').shift()
      // const pusher = new Pusher('de34f80f0848257e88e9', {
      //   cluster: 'ap2',
      //   encrypted: true,
      //    authEndpoint: 'api/broadcasting/auth',
      //    withCredentials: true,
      //   enableStats: false,
      //   enabledTransports: ['ws', 'wss'],
      //          auth: {
      //           headers: {
      //       'X-XSRF-TOKEN':decodeURIComponent(xsrfToken),
      //     },

      //   }
      // });


      const channelSubscription = () => {
        let channel = pusher.subscribe('private-msg.' + selectedUser)
        return channel
      }

      function startChat() {

         apiClient.post('/api/start-chat/', {
          id: selectedUser,
          message: message
         })
         .then((data) => {

           setMessage('')
         })

      }

    const next = () => {
        setCurrentPage((page) => Math.min(page + 1, lastPage));
    };

    const prev = () => {
        setCurrentPage((page) => Math.max(page - 1, 1));
    };

    const handleFiltersChange = (nextFilters) => {
        setFilters(nextFilters);
    };

    /**
     * Only non-empty filters are sent; is_remote goes out as 1 (never the strings
     * "true"/"false", which MySQL casts to 0). Filters are included on every page
     * request, so they are no longer lost when paginating.
     */
    const buildJobsUrl = (activeFilters, page) => {
        const params = new URLSearchParams();
        params.set('page', String(page));

        Object.entries(activeFilters).forEach(([key, value]) => {
            if (key === 'is_remote') {
                if (value) {
                    params.set(key, '1');
                }
            } else if (value !== '' && value !== null && value !== undefined) {
                params.set(key, String(value));
            }
        });

        return '/api/show-jobs?' + params.toString();
    };

  
    function getJobs(isActive = () => true) {
        setLoading(true);

        return apiClient.get(buildJobsUrl(debouncedFilters, currentPage))
            .then((response) => {
                if (!isActive()) {
                    return; // superseded by a newer request (filter/page change)
                }

                setLoading(false);
                applyJobsResponse(response.data);
            })
            .catch((error) => {
                if (!isActive()) {
                    return;
                }

                setLoading(false);
                console.error('Error fetching jobs:', error);
            });
    }

    function applyJobsResponse(data) {
        setRole(data.role);
        setCategories(data.categories ?? []);

        if (data?.startupCompanies?.length < 1) {
            return;
        }

        const jobList = data.jobs?.data ?? [];
        console.log('Sample job data:', jobList[0]);

        setJobs(jobList);
        setLastPage(data.jobs?.last_page ?? 1);

        setPagination({
            total: data.jobs?.total ?? 0,
            perPage: data.jobs?.per_page ?? 10,
            from: data.jobs?.from ?? null,
            to: data.jobs?.to ?? null,
        });
        setJob(jobList[0] ?? null);
        setCompanyId(data.company_id);
        setCompany(data.company);
        setUsers(data.users);
        setAuthenticatedUser(data.authenticatedUser);
        setUserName(data.name);
        setSubmissions(data.submissions);

        if (data.role == 2) {
            // Companies the candidate has applied to (chat recipients)
            setCompanies(data.companies);
        }

        if (data.role == 1) {
            // Candidates who applied to one of the recruiter's jobs (chat recipients)
            data.submissions?.forEach((_submission) => {
                setCandidates((prevCandidates) => (
                    prevCandidates.some((candidate) => candidate.id === _submission.user_id)
                        ? prevCandidates
                        : [...prevCandidates, { id: _submission.user_id, name: _submission.first_name }]
                ));
            });
        }
    }

    // Debounce filter input so typing does not fire a request per keystroke. The page is
    // reset in the same tick as the debounced filters, so a filter change results in
    // exactly one request (page 1 of the filtered results).
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedFilters(filters);
            setCurrentPage(1);
        }, 400);

        return () => clearTimeout(timer);
    }, [filters]);

    // Fetch whenever the (debounced) filters or the page change; responses of
    // superseded requests are ignored.
    useEffect(() => {
        let active = true;

        getJobs(() => active);

        return () => {
            active = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedFilters, currentPage]);

    // Page-level extras (success banner, chat recipient list, mobile menu)
    useEffect(() => {
        setSuccess(location.state?.addJob)
        const timer = setTimeout(() => {
            setSuccess(false)
        }, 3000)

        if(role == 1) {
            setCandidates((prevCandidates) => [...prevCandidates, {user_id: userId, name: senderName}])
        }

        if(!document.querySelector('.bj-close')?.classList.contains('d-none')) {
            props.closeMenu()
        }

        return () => clearTimeout(timer)
    }, [currentPage, selectedUser])

    /**
     * Real-time notifications. One Pusher connection for the lifetime of the page: it used
     * to be re-created on every job fetch (leaking a websocket connection each time), which
     * is no longer acceptable now that filters trigger requests as the user types.
     */
    useEffect(() => {
        if (companyId <= 0 || authenticatedUser <= 0) {
            return undefined;
        }

        const pusher = new Pusher('de34f80f0848257e88e9', {
            cluster: 'ap2',
            encrypted: true,
            authEndpoint: 'api/broadcasting/auth',
            withCredentials: true,
            enableStats: false,
            enabledTransports: ['ws', 'wss'],
            auth: {
                headers: {
                    'X-XSRF-TOKEN': decodeURIComponent(xsrfToken),
                },
            },
        });

        const messages = [];

        const companyChannel = pusher.subscribe('private-company.' + companyId);
        companyChannel.bind('Illuminate\\Notifications\\Events\\BroadcastNotificationCreated', function(data) {
            alert("GOOD NEWS");

            setCandidates((prevCandidates) => (
                prevCandidates.some((candidate) => candidate.id === data['user']['id'])
                    ? prevCandidates
                    : [...prevCandidates, data['user']]
            ));

            setReceivedMessages((prevMessages) => [...prevMessages, data['message']]);
            setUserId(data['user']['id']);

            props.updateMessageContext((prevObj) => [...prevObj, {senderName: data['user']['name'], message: data['message']}]);
            props.updateJobContext({user_id: data['user']['id'], board_job_id: null, submission: null, message: data['messages']});
            setSenderName(data['user']['name']);
        });

        let candidateChannel = null;

        if (role == 2) {
            candidateChannel = pusher.subscribe('private-candidate.' + authenticatedUser);
            candidateChannel.bind('job-msg', (data) => {
                messages.push(data['message']);
                alert("WE ARE HERE");

                setReceivedMessages((prevMessages) => [...prevMessages, data['message']]);
                props.updateMessageContext((prevObj) => [...prevObj, {senderName: data['user']['name'], message: data['message']}]);

                setSenderName(data['user']['name']);
                props.updateJobContext({user_id: data['user']['id'], board_job_id: null, submission: null, message: messages});
            });
        }

        return () => {
            companyChannel.unbind_all();
            candidateChannel?.unbind_all();
            pusher.disconnect();
        };
    }, [companyId, authenticatedUser, role]);

    async function getJob(id) {

        const response = await fetch('/api/single-job/'+id);
        const _job = await response.json();

        apiClient.get('/api/single-job/'+id)
        .then(function(response) {
            setJob(response.data.job)
            // document.querySelector('.jb-single-job')?.classList.remove('d-sm-none')
            // document.querySelector('.jb-jobs')?.classList.add('jb-all-jobs')
            // document.querySelector('.jb-add-job-btn')?.classList.add('d-sm-none')
            document.querySelector('.jb-single-job')?.classList.remove('bj-d-sm-none')
            document.querySelector('.jb-jobs')?.classList.add('jb-all-jobs')
            document.querySelector('.jb-add-job-btn')?.classList.add('bj-d-sm-none')

        })
    }


    const sendMessage = (company_id) => {
      if(!company_id) {
        company_id = companies[0]?.id
      }

      if(company_id < 1) {
        setMessage('')
        return
      }

      setReceivedMessages((prevMessages) => [...prevMessages, message])
      // props.updateMessageContext((prevMessages) => [...prevMessages, message])
      props.updateMessageContext((prevObj) => [...prevObj, {senderName: 'You', message: message}])
      apiClient.post('/api/send-msg', {
          id: Number(company_id),
          message: message
         })
    .then((res) => {


       setMessage('')
    })
  }

    return(
        <div>

            {
              success ?
              <div className="text-success text-center" style={{backgroundColor: '#c3ff624d', padding: '8px 0'}}>
                Job Created Successfully!
              </div>
              :''
            }

            <div className="text-center my-4">
              <h3>Job Search</h3>
              <p>Find your perfect job with advanced filters</p>
            </div>

            <div className="my-4 job-search-layout">
              <div className="row g-4 align-items-start">

                  {/* Advanced Filters */}
                  <div className="col-12 col-lg-3 job-filter-column">
                      <SearchFilters
                          filters={filters}
                          categories={categories}
                          onFiltersChange={handleFiltersChange}
                      />
                  </div>

                <div className="col-lg-9">
              <div>
                {
                  role == 1 ?
                    <div>

                      <div className="d-flex justify-content-between">

                          <h1 className="mb-0 text-two">Jobs</h1>
                           <div className="">
                              {
                                companyId > 0 ?
                                  <Link to="/add-job">
                                    <button type="button" className="btn bj-btn-secondary text-prime mb-3">
                                        Add Job
                                    </button>
                                </Link>
                                :
                                <button type="button" disabled className="btn bj-btn-secondary text-prime mb-3">
                                  Add Job
                                </button>
                              }
                              
                          </div>
                      </div>

                      {
                        companyId < 0 ?
                        <div className="text-end"><strong className="text-primary">Note:</strong> You will need to create a company before adding a job</div>
                        : ''
                      }
                      
                    </div>
                    : ''
                  }

                  <div className="mb-3 border-bottom"> </div>
                  
                  <div className="d-sm-block d-lg-flex gap-3">
                       <div className="w-40 jb-sm-card-w bg-one jb-lg-card-w jb-jobs">
                          {loading && (
                            <div className="text-center py-2">
                              <div className="spinner-border spinner-border-sm text-secondary" role="status">
                                <span className="visually-hidden">Loading jobs…</span>
                              </div>
                            </div>
                          )}

                          {!loading && jobs.length === 0 && (
                            <div className="job-empty-state">
                                <div className="job-empty-icon">
                                    <i className="bi bi-search"></i>
                                </div>

                                <h5>No jobs found</h5>

                                <p>
                                    We couldn't find any jobs matching your search.
                                    Try adjusting your filters or start a fresh search.
                                </p>

                                <button
                                    type="button"
                                    className="job-empty-clear-btn"
                                    onClick={() => setFilters(DEFAULT_FILTERS)}
                                >
                                    <i className="bi bi-arrow-counterclockwise me-2"></i>
                                    Clear All Filters
                                </button>
                            </div>
                        )}

                          {jobs.map(_job => (


<div
    className={`card bg-one mb-3 job-listing-card ${
        job?.id === _job.id ? "bj-border" : ""
    }`}
    key={"job-" + _job.id}
    onClick={() => getJob(_job.id)}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            getJob(_job.id);
        }
    }}
>
    <div className="card-body">
        <div className="d-flex align-items-start gap-3 mb-3">
            <div className="job-company-logo">
                {_job.company?.logo ? (
                    <img
                        src={'/uploads/images/' + _job.company.logo}
                        alt={_job.company?.title || 'Company'}
                    />
                ) : (
                    <span>
                        {_job.company?.title?.charAt(0) || 'C'}
                    </span>
                )}
            </div>

            <div className="flex-grow-1 min-w-0">
                <h5 className="job-card-title mb-1">
                    {_job.title}
                </h5>
                <div className="job-company-name">
                    {_job.company?.title || 'Company not specified'}
                </div>
            </div>
        </div>

        <div className="d-flex flex-wrap gap-2 mb-3">
            <span className="job-meta">
                <i className="bi bi-briefcase me-1"></i>
                {_job.job_type || _job.type || 'Not specified'}
            </span>

            <span className="job-meta">
                <i className="bi bi-geo-alt me-1"></i>
                {_job.is_remote ? 'Remote' : (_job.location || 'Not specified')}
            </span>

            {(_job.min_experience !== null &&
              _job.min_experience !== undefined) && (
                <span className="job-meta">
                    <i className="bi bi-clock me-1"></i>
                    {_job.min_experience}
                    {_job.max_experience !== null &&
                     _job.max_experience !== undefined
                        ? `–${_job.max_experience}`
                        : '+'} years
                </span>
            )}
        </div>

        <p className="job-card-description mb-3">
            {_job.description?.replace(/<[^>]*>/g, '').trim()}
        </p>

        <div className="d-flex justify-content-between align-items-center">
            <strong className="job-card-salary">
                {_job.salary
                    ? `PKR ${Number(_job.salary).toLocaleString()}`
                    : 'Salary not specified'}
            </strong>

            <small className="text-muted">
                {_job.created_at
                    ? new Date(_job.created_at).toLocaleDateString()
                    : ''}
            </small>
        </div>
    </div>
</div>

                           ))}


                           <div className="job-pagination">
    <div className="job-pagination-info">
        <strong>{pagination.total}</strong> jobs found

        {pagination.total > 0 && (
            <span>
                Showing {pagination.from}–{pagination.to} of {pagination.total}
            </span>
        )}
    </div>

    <div className="job-pagination-controls">
        <button
            className="job-page-btn"
            onClick={prev}
            disabled={currentPage <= 1}
            aria-label="Previous page"
        >
            <i className="bi bi-chevron-left"></i>
        </button>

        <span className="job-page-number">
            {currentPage} / {lastPage}
        </span>

        <button
            className="job-page-btn"
            onClick={next}
            disabled={currentPage >= lastPage}
            aria-label="Next page"
        >
            <i className="bi bi-chevron-right"></i>
        </button>
    </div>
</div>
                       </div>

                      {job ?
                        <>
                         <SingleJob job={job} company={company} role={role} submissions={submissions} authenticatedUser={authenticatedUser}/>
                         </>
                         : ''
                      }
                  </div>
                </div>
                </div>
              </div>

                {
                  !showMessage ?
                  <div className="position-fixed bg-three" style={{bottom: 20, borderRadius: '50%', padding: '4px', right: '50px', zIndex: 9, cursor: 'pointer'}} onClick={() => {setShowMessage(true)}}>
                    
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#000000"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M8 11H8.01M12 11H12.01M16 11H16.01M21 20L17.6757 18.3378C17.4237 18.2118 17.2977 18.1488 17.1656 18.1044C17.0484 18.065 16.9277 18.0365 16.8052 18.0193C16.6672 18 16.5263 18 16.2446 18H6.2C5.07989 18 4.51984 18 4.09202 17.782C3.71569 17.5903 3.40973 17.2843 3.21799 16.908C3 16.4802 3 15.9201 3 14.8V7.2C3 6.07989 3 5.51984 3.21799 5.09202C3.40973 4.71569 3.71569 4.40973 4.09202 4.21799C4.51984 4 5.0799 4 6.2 4H17.8C18.9201 4 19.4802 4 19.908 4.21799C20.2843 4.40973 20.5903 4.71569 20.782 5.09202C21 5.51984 21 6.0799 21 7.2V20Z" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg>
                  </div>
                  :
                  <div className="card position-fixed gorgeous-animate-chat bg-one bj-msg-chat-w" style={{bottom: '20px', right: '10px', zIndex: 9, height: '50%', overflow: 'auto'}}>
                  <div className="card-header position-sticky top-0 bg-two text-prime">

                    <div className="d-flex">
                      <div>
                         Chat Messages
                      </div>
                      <div style={{marginLeft: 'auto', cursor: 'pointer'}} onClick={()=>{setShowMessage(false)}}>
                       <svg viewBox="0 0 24 24" height="16" width="16" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fillRule="evenodd" clipRule="evenodd" d="M6.00001 11.25L18 11.25L18 12.75L6.00001 12.75L6.00001 11.25Z" fill="#ffffff"></path> </g></svg>
                      </div>
                    </div>
                    
                   
                  </div>

                  <div className="card-body">
                    <span><strong className="text-primary">Note </strong>{role == 1 ? 'Atleast 1 candidate must applied to one of your jobs to send messages' : 'You must atleast apply to 1 job for sending messages'}</span>
                    <p></p>
                    <div className="gorgeous-msg-recepient">
                      <strong><label>Recepient</label></strong>
                      {
                        role == 2 ?
                        <select  onChange={(e) => {setRecepient(e.target.value)}}>
                        {
                          companies.map((company) => (
                          <option key={company.id} value={company.id}>{company.title}</option>

                          ))
                        }
                      </select>

                      :

                      (
                        <select defaultValue={userId} onChange={(e) => {setUserId(e.target.value)}}>
                          {
                            candidates?.map((candidate) => (
                            <option key={candidate.id} value={candidate.id}>{candidate.name}</option>
                            ))
                          }
                        </select>
                      )}
                    </div>

                    {
                      msgContext?.map((msg) => (
                      <div key={msg.message+msg.senderName}>
                        <div className="my-2"><strong>{msg.senderName}</strong></div>
                        <div>{msg.message}</div>
                      </div>
                      ))
                    }

                  </div>

                  <div className="card-footer p-3 bg-one">

                  <strong><label>Your message </label></strong>
                    <div className="">
                      
                      <textarea className="w-100" onChange={(e) => {setMessage(e.target.value)}} value={message}>
                      </textarea>
                    </div>

                    <div className="d-flex justify-content-end">
                      <button className="btn bj-btn-prime text-prime" onClick={() => {sendMessage( role == 1 ? userId : recepient)}}>Send</button>
                    </div>
                    
                    
                  </div>
                </div>
              }
            </div>
        </div>
    )
}
/**
Below are the three colors that will be used in your website
#4f4a47 primary color
#238a85 secondary color
#f7fffe background color

Todos
1) Check for spacing i.e padding/margin/gap. Use consistent spacing
2) Check for font sizes. Use consistent font sizes
3) Add images to job title................done
4) Check for text color. Text color should be brown-black
5) Add accept/reject canidate column(send message for accepted candidate)
6) Make the save button out of card when adding a company
7) Handle all responsive break points for less than d-sm-flex viewport
8) Add menubar icon for mobile sites
9) Set the height for each grid child (show company page)
10) Make the card to 100% width for responsive

Following files have been uploaded to hosting site************
1) BoardJobController
2) SubmissionController
3) CompanyController
4) ProfileController
5) api.php
6) web.php
7) channels.php
8) console.php
9) Broadcasting/SubmissionChannel.php
10) User.php
11) BoardJob.php
12) Company.php
13) Skill.php
14) Submission.php
15) Notifications/ApplicationSubmitted
16) Events/MessageEvent
17) StatusLiked
18) app.css
19) welcome.blade.php
20) MessageContext
21) js/countries.js


Todos fixes for******
1) Issue with recruiter applying to a job. You can provide message 

**/

export default ShowJob

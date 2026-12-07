// Feature        	                                  localStorage	                  sessionStorage
// Survives refresh	                                  Yes                            	Yes
// Survives browser restart   	                      Yes                            	No
// Closing tab	                                      Preserved	                      Cleared
// New tab	                                          Shared for same origin	        Separate
// Expiration	                                        Until manually cleared	        When tab session ends
// Storage limit	                                    Usually ~5–10 MB	              Usually ~5–10 MB

export function setSessionStorage(key, value){
  return sessionStorage.setItem(key, value)
}

export function getSessionStorage(key){
  return sessionStorage.getItem(key)
}


//     sessionStorage.removeItem('currentPage');
// }, 30 * 60 * 1000);
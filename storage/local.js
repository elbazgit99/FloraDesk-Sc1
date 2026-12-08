
// Feature        	                                  localStorage	                  sessionStorage
// Survives refresh	                                  Yes                            	Yes
// Survives browser restart   	                      Yes                            	No
// Closing tab	                                      Preserved	                      Cleared
// New tab	                                          Shared for same origin	        Separate
// Expiration	                                        Until manually cleared	        When tab session ends
// Storage limit	                                    Usually ~5–10 MB	              Usually ~5–10 MB



export function saveLocalStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getLocalStorage(key) {
  const data = localStorage.getItem(key);

  if (!data) {
    return null;
  }

  return JSON.parse(data);
}
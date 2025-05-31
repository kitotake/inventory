export interface ServerResponse<T = any> {
    data: T;
    message: string;
  }
  
  export const fetchNui = async <T = any>(
    eventName: string,
    data?: any,
    mockData?: T
  ): Promise<T> => {
    const options = {
      method: 'post',
      headers: {
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: JSON.stringify(data),
    };
  
    if (process.env.NODE_ENV === 'development' && mockData) {
      return mockData;
    }
  
    const resourceName = (window as any).GetParentResourceName
      ? (window as any).GetParentResourceName()
      : 'nui-frame-app';
  
    const resp = await fetch(`https://${resourceName}/${eventName}`, options);
    return await resp.json();
  };
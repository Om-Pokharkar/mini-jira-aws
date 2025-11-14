const awsConfig = {
  Auth: {
    region: 'ap-south-1',
    userPoolId: 'ap-south-1_tql9b8pBc',
    userPoolWebClientId: '5kb5v1rebp5cdpdv4u9q4v7qh9', // Replace with your App Client ID
  }/*,
  API: {
    REST: {
      miniJiraApi: {
        endpoint: '5kb5v1rebp5cdpdv4u9q4v7qh9', // Replace with your Invoke URL
        region: 'ap-south-1'
      }
    }
  }*/
};

export default awsConfig;
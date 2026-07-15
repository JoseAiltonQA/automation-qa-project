// Estado compartilhado entre step definitions de API
// Cada feature seta response/responseTime nos seus When steps
// Os Then steps compartilhados lêem daqui

const sharedState = {
  response: null,
  responseTime: 0,
  searchTerm: '',
};

export default sharedState;

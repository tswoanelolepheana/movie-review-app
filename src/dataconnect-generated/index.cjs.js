const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'movie-review-app',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const createNewMovieProjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNewMovieProject', inputVars);
}
createNewMovieProjectRef.operationName = 'CreateNewMovieProject';
exports.createNewMovieProjectRef = createNewMovieProjectRef;

exports.createNewMovieProject = function createNewMovieProject(dcOrVars, vars) {
  return executeMutation(createNewMovieProjectRef(dcOrVars, vars));
};

const getMovieProjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetMovieProject', inputVars);
}
getMovieProjectRef.operationName = 'GetMovieProject';
exports.getMovieProjectRef = getMovieProjectRef;

exports.getMovieProject = function getMovieProject(dcOrVars, vars) {
  return executeQuery(getMovieProjectRef(dcOrVars, vars));
};

const addProjectSceneRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddProjectScene', inputVars);
}
addProjectSceneRef.operationName = 'AddProjectScene';
exports.addProjectSceneRef = addProjectSceneRef;

exports.addProjectScene = function addProjectScene(dcOrVars, vars) {
  return executeMutation(addProjectSceneRef(dcOrVars, vars));
};

const listMediaAssetsForUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListMediaAssetsForUser', inputVars);
}
listMediaAssetsForUserRef.operationName = 'ListMediaAssetsForUser';
exports.listMediaAssetsForUserRef = listMediaAssetsForUserRef;

exports.listMediaAssetsForUser = function listMediaAssetsForUser(dcOrVars, vars) {
  return executeQuery(listMediaAssetsForUserRef(dcOrVars, vars));
};

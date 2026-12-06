export class ErrorInvalidArgument extends Error {
  constructor(description) {
    super();
    this.tipo = "INVALID_ARGUMENT";
    this.description = description;
  }
}

export class ErrorNotFound extends Error {
  constructor(description) {
    super();
    this.tipo = "NOT_FOUND";
    this.description = description;
  }
}

export class ErrorAuthothentication extends Error {
  constructor(description = "Authentication Error") {
    super();
    this.tipo = "AUTHENTICATION_ERROR";
    this.description = description;
  }
}

export class ErrorPermissions extends Error {
  constructor(description = "Permissions Error") {
    super();
    this.tipo = "PERMISSIONS_ERROR";
    this.description = description;
  }
}

export class ErrorDuplicatedElement extends Error {
  constructor(description) {
    super();
    this.tipo = "ALREADY_EXIST";
    this.description = description;
  }
}

export class ErrorInvalidQuantity extends Error {
  constructor(description) {
    super();
    this.tipo = "INVALID_QUANTITY";
    this.description = description;
  }
}

export class ErrorPayloadTooLarge extends Error {
  constructor(description) {
    super();
    this.tipo = "PAYLOAD_TOO_LARGE";
    this.description = description;
  }
}

export class ErrorTooManyRequests extends Error {
  constructor(description = "Demasiados intentos, probá de nuevo más tarde") {
    super();
    this.tipo = "TOO_MANY_REQUESTS";
    this.description = description;
  }
}

export class ErrorBadGateway extends Error {
  constructor(description) {
    super();
    this.tipo = "BAD_GATEWAY";
    this.description = description;
  }
}

export class ErrorServiceUnavailable extends Error {
  constructor(description) {
    super();
    this.tipo = "SERVICE_UNAVAILABLE";
    this.description = description;
  }
}

class ApiResponse {
  constructor(status, data, message = "Completed") {
    this.status = status;
    this.message = message;
    this.data = data;
  }
}
export { ApiResponse };

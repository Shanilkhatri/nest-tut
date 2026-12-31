export class APIResponseDto <r> {
    statusCode: number;
    message: string;
    data?: r;
}
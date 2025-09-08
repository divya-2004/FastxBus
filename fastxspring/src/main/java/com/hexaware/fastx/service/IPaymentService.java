package com.hexaware.fastx.service;
import java.util.List;
import com.hexaware.fastx.dto.PaymentDto;
import com.hexaware.fastx.entity.Payment;

public interface IPaymentService {
    //Payment makePayment(PaymentDto dto);
    Payment getPaymentByPaymentId(int paymentId);
    List<Payment> getPaymentByBookingId(int bookingId);
    String refundPayment(int paymentId);
    String requestRefund(int paymentId); 
    List<Payment> getAllPayment();
    List<Payment> makePayment(PaymentDto dto);
}

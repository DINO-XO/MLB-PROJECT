package com.example.medical_lab_full.repository;

import com.example.medical_lab_full.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserId(Long userId);

    // ✅ SLOT CHECK PER DAY + TIME
    boolean existsByLabTestIdAndBookingDateAndSlotTime(
            Long labTestId,
            LocalDate bookingDate,
            LocalTime slotTime
    );

    // ✅ USED FOR FETCHING BOOKED SLOTS PER DAY
    List<Booking> findByLabTestIdAndBookingDate(
            Long labTestId,
            LocalDate bookingDate
    );
}

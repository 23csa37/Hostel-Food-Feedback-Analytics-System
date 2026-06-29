package com.hostelfoodfeedback.service.impl;

import com.hostelfoodfeedback.entity.Hostel;
import com.hostelfoodfeedback.dto.request.HostelRequest;
import com.hostelfoodfeedback.dto.response.HostelResponse;
import com.hostelfoodfeedback.exception.ResourceNotFoundException;
import com.hostelfoodfeedback.mapper.HostelMapper;
import com.hostelfoodfeedback.repository.HostelRepository;
import com.hostelfoodfeedback.service.HostelService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class HostelServiceImpl implements HostelService {

    private final HostelRepository hostelRepository;
    private final HostelMapper hostelMapper;

    public HostelServiceImpl(HostelRepository hostelRepository, HostelMapper hostelMapper) {
        this.hostelRepository = hostelRepository;
        this.hostelMapper = hostelMapper;
    }

    @Override
    @Transactional
    public HostelResponse createHostel(HostelRequest request) {
        Hostel hostel = hostelMapper.toEntity(request);
        Hostel saved = hostelRepository.save(hostel);
        return hostelMapper.toResponse(saved);
    }

    @Override
    public HostelResponse getHostelById(Long id) {
        Hostel hostel = hostelRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hostel not found with id: " + id));
        return hostelMapper.toResponse(hostel);
    }

    @Override
    public List<HostelResponse> getAllHostels() {
        return hostelRepository.findAll().stream()
                .map(hostelMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public HostelResponse updateHostel(Long id, HostelRequest request) {
        Hostel hostel = hostelRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hostel not found with id: " + id));
        hostelMapper.updateEntity(request, hostel);
        Hostel updated = hostelRepository.save(hostel);
        return hostelMapper.toResponse(updated);
    }

    @Override
    @Transactional
    public void deleteHostel(Long id) {
        if (!hostelRepository.existsById(id)) {
            throw new ResourceNotFoundException("Hostel not found with id: " + id);
        }
        hostelRepository.deleteById(id);
    }
}

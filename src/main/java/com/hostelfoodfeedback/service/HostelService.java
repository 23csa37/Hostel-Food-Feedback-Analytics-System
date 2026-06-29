package com.hostelfoodfeedback.service;

import com.hostelfoodfeedback.dto.request.HostelRequest;
import com.hostelfoodfeedback.dto.response.HostelResponse;

import java.util.List;

public interface HostelService {
    HostelResponse createHostel(HostelRequest request);
    HostelResponse getHostelById(Long id);
    List<HostelResponse> getAllHostels();
    HostelResponse updateHostel(Long id, HostelRequest request);
    void deleteHostel(Long id);
}

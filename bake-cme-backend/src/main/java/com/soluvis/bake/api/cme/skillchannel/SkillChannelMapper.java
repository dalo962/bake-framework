package com.soluvis.bake.api.cme.skillchannel;

import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.cme.skillchannel.vo.SkillChannel;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface SkillChannelMapper {
	List<SkillChannel> selectSkillChannelList(SkillChannel skillChannel);
    SkillChannel selectSkillChannelById(SkillChannel skillChannel);
    SkillChannel selectSkillChannelByName(SkillChannel skillChannel);

	int insertSkillChannel(SkillChannel skillChannel, String userCd);
	int updateSkillChannel(SkillChannel skillChannel, String userCd);
	int deleteSkillChannel(SkillChannel skillChannel, String userCd);

    List<Skill> selectChildSkill(Long parentId);
}
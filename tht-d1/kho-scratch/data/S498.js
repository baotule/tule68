makeLesson("S498", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "set",
        "Còn",
        4
      ],
      [
        "set",
        "Điểm",
        0
      ],
      [
        "set",
        "Báo",
        "Chọn điểm"
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Đón"
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -120,
        -30
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Chọn",
            1
          ],
          [
            "together",
            "Xét"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Chọn",
            2
          ],
          [
            "together",
            "Xét"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Chọn",
            3
          ],
          [
            "together",
            "Xét"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Xét"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "set",
            "Đích",
            [
              "item",
              [
                "var",
                "Chọn"
              ],
              "Vị"
            ]
          ],
          [
            "set",
            "KháchN",
            [
              "item",
              [
                "var",
                "Chọn"
              ],
              "Chỗ"
            ]
          ],
          [
            "set",
            "Hạn",
            [
              "item",
              [
                "var",
                "Chọn"
              ],
              "Hạn"
            ]
          ],
          [
            "set",
            "Tới",
            [
              "+",
              [
                "var",
                "Giờ"
              ],
              [
                "/",
                [
                  "math",
                  "abs",
                  [
                    "-",
                    [
                      "var",
                      "Đích"
                    ],
                    [
                      "pos"
                    ]
                  ]
                ],
                20
              ]
            ]
          ],
          [
            "set",
            "Trùng",
            0
          ],
          [
            "set",
            "i",
            0
          ],
          [
            "repeat",
            [
              "length",
              "Đón"
            ],
            [
              [
                "add",
                "i",
                1
              ],
              [
                "if",
                [
                  "=",
                  [
                    "item",
                    [
                      "var",
                      "i"
                    ],
                    "Đón"
                  ],
                  [
                    "var",
                    "Chọn"
                  ]
                ],
                [
                  [
                    "set",
                    "Trùng",
                    1
                  ]
                ]
              ]
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Trùng"
              ],
              1
            ],
            [
              [
                "set",
                "Báo",
                "Đã đón"
              ]
            ],
            [
              [
                "either",
                [
                  ">",
                  [
                    "var",
                    "KháchN"
                  ],
                  [
                    "var",
                    "Còn"
                  ]
                ],
                [
                  [
                    "set",
                    "Báo",
                    "Hết ghế"
                  ]
                ],
                [
                  [
                    "either",
                    [
                      ">",
                      [
                        "var",
                        "Tới"
                      ],
                      [
                        "var",
                        "Hạn"
                      ]
                    ],
                    [
                      [
                        "set",
                        "Báo",
                        "Trễ giờ"
                      ]
                    ],
                    [
                      [
                        "glide",
                        0.4,
                        [
                          "var",
                          "Đích"
                        ],
                        -30
                      ],
                      [
                        "set",
                        "Giờ",
                        [
                          "var",
                          "Tới"
                        ]
                      ],
                      [
                        "add",
                        "Còn",
                        [
                          "-",
                          0,
                          [
                            "var",
                            "KháchN"
                          ]
                        ]
                      ],
                      [
                        "set",
                        "Điểm",
                        [
                          "var",
                          "Chọn"
                        ]
                      ],
                      [
                        "push",
                        [
                          "var",
                          "Chọn"
                        ],
                        "Đón"
                      ],
                      [
                        "push",
                        [
                          "join",
                          [
                            "join",
                            [
                              "join",
                              [
                                "join",
                                "P",
                                [
                                  "var",
                                  "Chọn"
                                ]
                              ],
                              " giờ "
                            ],
                            [
                              "var",
                              "Giờ"
                            ]
                          ],
                          [
                            "join",
                            " ghế ",
                            [
                              "var",
                              "Còn"
                            ]
                          ]
                        ],
                        "Dãy"
                      ],
                      [
                        "set",
                        "Báo",
                        [
                          "join",
                          "Còn ",
                          [
                            "var",
                            "Còn"
                          ]
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            "set",
            "Bận",
            0
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Giờ",
    "Còn",
    "Điểm",
    "Báo",
    "Chọn",
    "Đích",
    "KháchN",
    "Hạn",
    "Tới",
    "i",
    "Trùng",
    "Bận"
  ],
  "lists": {
    "Dãy": [],
    "Đón": [],
    "Chỗ": [
      2,
      1,
      2
    ],
    "Vị": [
      -80,
      -20,
      40
    ],
    "Hạn": [
      6,
      6,
      10
    ]
  },
  "hiddenVars": [
    "Chọn",
    "Đích",
    "KháchN",
    "Hạn",
    "Tới",
    "i",
    "Trùng",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        2,
        4
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Tới",
        [
          "var",
          "Giờ"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ": 8,
    "Còn": 0,
    "Điểm": 3,
    "other": 40,
    "list": "P1 giờ 2 ghế 2,P3 giờ 8 ghế 0",
    "Báo": "Còn 0"
  },
  "hint": "Quên thời gian đi:Đổi Tới thành Giờ.",
  "positions": [
    [
      -120,
      -115
    ],
    [
      -120,
      -30
    ],
    [
      10,
      105
    ],
    [
      -80,
      105
    ],
    [
      90,
      125
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    30,
    30,
    40
  ],
  "layers": [
    5,
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Xe có 4 ghế, xuất phát x=-120 lúc giờ 0. Chọn Đồng hồ (điểm 1: 2 khách, x=-80, hạn 6), Thẻ số (điểm 2: 1 khách, x=-20, hạn 6), Trạm nghỉ (điểm 3: 2 khách, x=40, hạn 10). Mỗi 20 pixel mất 1 giờ. Tính giờ tới từ vị trí xe hiện tại; chỉ đón nếu không trễ/đủ ghế/chưa đón. Dãy ghi điểm, giờ và ghế còn. Thử nhiều thứ tự.",
    "call": "In giờ xe qua từng điểm và số ghế còn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 0.8
          },
          {
            "actor": 4
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Giờ": 8,
          "Còn": 0,
          "Điểm": 3,
          "other": 40,
          "list": "P1 giờ 2 ghế 2,P3 giờ 8 ghế 0",
          "Báo": "Còn 0"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.8
          },
          {
            "actor": 2
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Giờ": 5,
          "Còn": 3,
          "Điểm": 2,
          "other": -20,
          "list": "P2 giờ 5 ghế 3",
          "Báo": "Trễ giờ"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 0.8
          },
          {
            "actor": 2
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Giờ": 2,
          "Còn": 2,
          "Điểm": 1,
          "other": -80,
          "Báo": "Đã đón"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 0.8
          },
          {
            "actor": 4
          },
          {
            "delay": 0.8
          },
          {
            "actor": 3
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Giờ": 8,
          "Còn": 0,
          "Điểm": 3,
          "Báo": "Hết ghế"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      330,
      90,
      145,
      165
    ]
  },
  "printCompact": true
});

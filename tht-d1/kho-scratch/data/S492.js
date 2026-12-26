makeLesson("S492", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Màu",
        1
      ],
      [
        "set",
        "Dài",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Mẫu"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "effect",
        "COLOR",
        40
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Màu",
        [
          "+",
          [
            "mod",
            [
              "var",
              "Màu"
            ],
            3
          ],
          1
        ]
      ],
      [
        "effect",
        "COLOR",
        [
          "×",
          40,
          [
            "var",
            "Màu"
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Màu ",
          [
            "var",
            "Màu"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "<",
          [
            "length",
            "Dãy"
          ],
          8
        ],
        [
          [
            "push",
            [
              "var",
              "Màu"
            ],
            "Dãy"
          ],
          [
            "set",
            "Dài",
            0
          ],
          [
            "wipe",
            "Mẫu"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Mẫu"
      ],
      [
        "set",
        "Dài",
        0
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          ">",
          [
            "length",
            "Dãy"
          ],
          0
        ],
        [
          [
            "set",
            "Dài",
            0
          ],
          [
            "set",
            "Thử",
            0
          ],
          [
            "wipe",
            "Mẫu"
          ],
          [
            "until",
            [
              ">",
              [
                "var",
                "Dài"
              ],
              0
            ],
            [
              [
                "add",
                "Thử",
                1
              ],
              [
                "set",
                "i",
                0
              ],
              [
                "set",
                "Khớp",
                1
              ],
              [
                "repeat",
                [
                  "length",
                  "Dãy"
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
                      "not",
                      [
                        "=",
                        [
                          "item",
                          [
                            "var",
                            "i"
                          ],
                          "Dãy"
                        ],
                        [
                          "item",
                          [
                            "+",
                            [
                              "mod",
                              [
                                "-",
                                [
                                  "var",
                                  "i"
                                ],
                                1
                              ],
                              [
                                "var",
                                "Thử"
                              ]
                            ],
                            1
                          ],
                          "Dãy"
                        ]
                      ]
                    ],
                    [
                      [
                        "set",
                        "Khớp",
                        0
                      ]
                    ]
                  ]
                ]
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Khớp"
                  ],
                  1
                ],
                [
                  [
                    "set",
                    "Dài",
                    [
                      "var",
                      "Thử"
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            "set",
            "i",
            0
          ],
          [
            "repeat",
            [
              "var",
              "Dài"
            ],
            [
              [
                "add",
                "i",
                1
              ],
              [
                "push",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "Dãy"
                ],
                "Mẫu"
              ]
            ]
          ],
          [
            "say",
            [
              "join",
              "Mẫu dài ",
              [
                "var",
                "Dài"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Màu",
    "Dài",
    "Thử",
    "i",
    "Khớp",
    "Báo"
  ],
  "lists": {
    "Dãy": [],
    "Mẫu": []
  },
  "hiddenVars": [
    "i",
    "Thử",
    "Khớp",
    "Báo"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        2,
        3,
        2,
        3
      ],
      "kind": "variable",
      "wrong": [
        "repeat",
        [
          "var",
          "Thử"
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
              "not",
              [
                "=",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "Dãy"
                ],
                [
                  "item",
                  [
                    "+",
                    [
                      "mod",
                      [
                        "-",
                        [
                          "var",
                          "i"
                        ],
                        1
                      ],
                      [
                        "var",
                        "Thử"
                      ]
                    ],
                    1
                  ],
                  "Dãy"
                ]
              ]
            ],
            [
              [
                "set",
                "Khớp",
                0
              ]
            ]
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Dài": 2,
    "list": "1,2,1,2,1",
    "mauList": "1,2"
  },
  "hint": "Thử mẫu 3:Nhập 1,2,3,1,2.",
  "positions": [
    [
      -10,
      -105
    ],
    [
      0,
      0
    ],
    [
      150,
      110
    ],
    [
      -15,
      110
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    32,
    30,
    30
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Ngọc đổi màu số 1,2,3. Bấm Thẻ số để nối màu vào dãy (tối đa 8), Bạn nhỏ xóa dãy. Bấm Rô-bốt tìm chu kỳ ngắn nhất. Thử độ dài từ 1 lên, so mọi phần tử với vị trí (i-1) chia dư độ dài +1. Phần cuối thiếu vẫn phải đúng. Mẫu là dãy con đầu tiên ngắn nhất tái tạo được toàn dãy.",
    "call": "Giữ mẫu ngắn nhất tạo lại toàn dãy",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Dài": 2,
          "list": "1,2,1,2,1",
          "mauList": "1,2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Dài": 1,
          "list": "1,1,1",
          "mauList": "1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Dài": 3,
          "list": "1,2,3",
          "mauList": "1,2,3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Dài": 0,
          "list": "",
          "mauList": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      95,
      135,
      204
    ],
    "Mẫu": [
      300,
      165,
      130,
      132
    ]
  },
  "printCompact": true
});

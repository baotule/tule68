makeLesson("S235", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "A",
        0
      ],
      [
        "set",
        "B",
        2
      ],
      [
        "set",
        "C",
        7
      ],
      [
        "set",
        "Lớn",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "A",
        [
          "-",
          1,
          [
            "var",
            "A"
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
        "set",
        "B",
        [
          "-",
          6,
          [
            "var",
            "B"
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
        "set",
        "C",
        [
          "-",
          16,
          [
            "var",
            "C"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "wipe",
        "Số"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "push",
        [
          "var",
          "A"
        ],
        "Số"
      ],
      [
        "push",
        [
          "var",
          "B"
        ],
        "Số"
      ],
      [
        "push",
        [
          "var",
          "C"
        ],
        "Số"
      ],
      [
        "set",
        "Lớn",
        0
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "repeat",
        3,
        [
          [
            "add",
            "i",
            1
          ],
          [
            "if",
            [
              ">",
              [
                "item",
                [
                  "var",
                  "i"
                ],
                "Số"
              ],
              0
            ],
            [
              [
                "set",
                "j",
                0
              ],
              [
                "repeat",
                3,
                [
                  [
                    "add",
                    "j",
                    1
                  ],
                  [
                    "if",
                    [
                      "not",
                      [
                        "=",
                        [
                          "var",
                          "i"
                        ],
                        [
                          "var",
                          "j"
                        ]
                      ]
                    ],
                    [
                      [
                        "set",
                        "k",
                        [
                          "-",
                          [
                            "-",
                            6,
                            [
                              "var",
                              "i"
                            ]
                          ],
                          [
                            "var",
                            "j"
                          ]
                        ]
                      ],
                      [
                        "set",
                        "N",
                        [
                          "+",
                          [
                            "+",
                            [
                              "×",
                              100,
                              [
                                "item",
                                [
                                  "var",
                                  "i"
                                ],
                                "Số"
                              ]
                            ],
                            [
                              "×",
                              10,
                              [
                                "item",
                                [
                                  "var",
                                  "j"
                                ],
                                "Số"
                              ]
                            ]
                          ],
                          [
                            "item",
                            [
                              "var",
                              "k"
                            ],
                            "Số"
                          ]
                        ]
                      ],
                      [
                        "push",
                        [
                          "var",
                          "N"
                        ],
                        "Dãy"
                      ],
                      [
                        "if",
                        [
                          ">",
                          [
                            "var",
                            "N"
                          ],
                          [
                            "var",
                            "Lớn"
                          ]
                        ],
                        [
                          [
                            "set",
                            "Lớn",
                            [
                              "var",
                              "N"
                            ]
                          ]
                        ]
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
        "say",
        [
          "join",
          "Lớn nhất ",
          [
            "var",
            "Lớn"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "A",
    "B",
    "C",
    "i",
    "j",
    "k",
    "N",
    "Lớn"
  ],
  "lists": {
    "Số": [],
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "j",
    "k",
    "N",
    "Lớn"
  ],
  "bugs": [
    {
      "path": [
        4,
        9,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "item",
          [
            "var",
            "i"
          ],
          "Số"
        ],
        -1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "A": 0,
    "B": 2,
    "C": 7,
    "Lớn": 720,
    "list": "207,270,702,720"
  },
  "hint": "Bốn thẻ:Thử lập cách duyệt bốn vị trí.",
  "positions": [
    [
      -130,
      70
    ],
    [
      130,
      -90
    ],
    [
      0,
      70
    ],
    [
      130,
      70
    ]
  ],
  "upright": true,
  "sizes": [
    32,
    28,
    30,
    30
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Thẻ số chọn A=0 hoặc 1; Bạn nhỏ chọn B=2 hoặc 4; Rô-bốt chọn C=7 hoặc 9. Bấm Cáo thử mọi cách xếp đủ ba thẻ: không cho 0 đứng đầu. Xem danh sách số đã thử và số lớn nhất.",
    "call": "Đọc số lớn nhất ghép đủ thẻ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "A": 0,
          "B": 2,
          "C": 7,
          "Lớn": 720,
          "list": "207,270,702,720"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "A": 1,
          "B": 4,
          "C": 9,
          "Lớn": 941,
          "list": "149,194,419,491,914,941"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Lớn": 740,
          "list": "407,470,704,740"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      5,
      152,
      140,
      202
    ]
  },
  "printCompact": true
});

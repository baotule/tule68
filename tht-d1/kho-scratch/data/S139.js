makeLesson("S139", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "A",
        1
      ],
      [
        "set",
        "B",
        1
      ],
      [
        "set",
        "Ghép",
        "Chờ"
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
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
            "A",
            [
              "-",
              3,
              [
                "var",
                "A"
              ]
            ]
          ],
          [
            "nextCostume"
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
            "B",
            [
              "-",
              3,
              [
                "var",
                "B"
              ]
            ]
          ],
          [
            "nextCostume"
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
            "wipe",
            "Dãy"
          ],
          [
            "wipe",
            "Trái"
          ],
          [
            "wipe",
            "Phải"
          ],
          [
            "set",
            "i",
            1
          ],
          [
            "repeat",
            3,
            [
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "A"
                  ],
                  1
                ],
                [
                  [
                    "push",
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "A1"
                    ],
                    "Trái"
                  ]
                ],
                [
                  [
                    "push",
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "A2"
                    ],
                    "Trái"
                  ]
                ]
              ],
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "B"
                  ],
                  1
                ],
                [
                  [
                    "push",
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "B1"
                    ],
                    "Phải"
                  ]
                ],
                [
                  [
                    "push",
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "B2"
                    ],
                    "Phải"
                  ]
                ]
              ],
              [
                "add",
                "i",
                1
              ]
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "item",
                3,
                "Trái"
              ],
              [
                "item",
                1,
                "Phải"
              ]
            ],
            [
              [
                "set",
                "Ghép",
                "Khớp"
              ],
              [
                "set",
                "i",
                1
              ],
              [
                "repeat",
                3,
                [
                  [
                    "push",
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "Trái"
                    ],
                    "Dãy"
                  ],
                  [
                    "add",
                    "i",
                    1
                  ]
                ]
              ],
              [
                "set",
                "i",
                2
              ],
              [
                "repeat",
                2,
                [
                  [
                    "push",
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "Phải"
                    ],
                    "Dãy"
                  ],
                  [
                    "add",
                    "i",
                    1
                  ]
                ]
              ],
              [
                "send",
                "Hiện"
              ]
            ],
            [
              [
                "set",
                "Ghép",
                "Không khớp"
              ],
              [
                "together",
                "Sai"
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
    ],
    [
      0,
      [
        "receive",
        "Hiện"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        5,
        [
          [
            "effect",
            "color",
            [
              "×",
              35,
              [
                "item",
                [
                  "var",
                  "i"
                ],
                "Dãy"
              ]
            ]
          ],
          [
            "say",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Dãy"
            ]
          ],
          [
            "add",
            "i",
            1
          ],
          [
            "wait",
            0.2
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Sai"
      ],
      [
        "say",
        "Đổi đoạn B hoặc A."
      ]
    ]
  ],
  "vars": [
    "A",
    "B",
    "Ghép",
    "i",
    "Bận"
  ],
  "lists": {
    "A1": [
      1,
      2,
      3
    ],
    "A2": [
      2,
      3,
      4
    ],
    "B1": [
      3,
      4,
      2
    ],
    "B2": [
      4,
      1,
      2
    ],
    "Trái": [],
    "Phải": [],
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        2,
        6,
        2,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "i",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "A": 1,
    "B": 1,
    "Ghép": "Khớp",
    "list": "1,2,3,4,2",
    "say": "2"
  },
  "hint": "Đoạn dài:Thử mỗi đoạn 4 số và chỉ bỏ một số nối.",
  "positions": [
    [
      0,
      10
    ],
    [
      -170,
      -125
    ],
    [
      170,
      -125
    ],
    [
      -105,
      55
    ],
    [
      105,
      55
    ]
  ],
  "upright": true,
  "sizes": [
    35,
    27,
    24,
    115,
    115
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chọn thẻ đoạn A hoặc B: mỗi đoạn là 3 số tượng trưng 3 tín hiệu màu. Bấm Bạn nhỏ: nếu số cuối A bằng số đầu B thì ghép thành 5 số (chỉ giữ một số nối), nếu khác báo không khớp. Không phát giai điệu.",
    "call": "Hiện chuỗi liền mạch không lặp số nối",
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
          "A": 1,
          "B": 1,
          "Ghép": "Khớp",
          "list": "1,2,3,4,2",
          "say": "2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 1
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "A": 1,
          "B": 2,
          "Ghép": "Không khớp",
          "list": ""
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "A": 2,
          "B": 2,
          "Ghép": "Khớp",
          "list": "2,3,4,1,2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "A": 2,
          "B": 1,
          "Ghép": "Không khớp",
          "list": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      155,
      225,
      165,
      110
    ]
  },
  "varPositions": {
    "A": [
      6,
      6
    ],
    "B": [
      125,
      6
    ],
    "Ghép": [
      250,
      6
    ]
  },
  "printCompact": true
});
